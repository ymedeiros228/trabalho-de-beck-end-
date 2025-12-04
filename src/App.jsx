
import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import ProductList from './components/ProductList.jsx'
import ProductForm from './components/ProductForm.jsx'
import Cart from './components/Cart.jsx'
import Checkout from './components/Checkout.jsx'
import OrderHistory from './components/OrderHistory.jsx'

export default function App(){
  const [products, setProducts] = useState([])
  const [editing, setEditing] = useState(null)
  const [cart, setCart] = useState([])
  const [orders, setOrders] = useState([])
  const [address, setAddress] = useState(null)

  useEffect(()=>{
    const p = localStorage.getItem('plug_products')
    const c = localStorage.getItem('plug_cart')
    const o = localStorage.getItem('plug_orders')
    const a = localStorage.getItem('plug_address')
    setProducts(p ? JSON.parse(p) : sampleProducts())
    setCart(c ? JSON.parse(c) : [])
    setOrders(o ? JSON.parse(o) : [])
    setAddress(a ? JSON.parse(a) : null)
  },[])

  useEffect(()=>{ localStorage.setItem('plug_products', JSON.stringify(products)) },[products])
  useEffect(()=>{ localStorage.setItem('plug_cart', JSON.stringify(cart)) },[cart])
  useEffect(()=>{ localStorage.setItem('plug_orders', JSON.stringify(orders)) },[orders])
  useEffect(()=>{ localStorage.setItem('plug_address', JSON.stringify(address)) },[address])

  function sampleProducts(){
    return [
      { id: cryptoRandomId(), title: 'Camiseta Azul', price: 59.90, description: 'Camiseta 100% algodão - azul', image: '', stock: 10 },
      { id: cryptoRandomId(), title: 'Headset Gamer', price: 249.90, description: 'Headset com microfone', image: '', stock: 5 },
      { id: cryptoRandomId(), title: 'Caneca Estilizada', price: 29.90, description: 'Caneca 350ml', image: '', stock: 20 }
    ]
  }

  function cryptoRandomId(){ return Math.random().toString(36).slice(2,9) }

  function addProduct(product){ setProducts(prev => [{ ...product, id: cryptoRandomId() }, ...prev]) }
  function updateProduct(id, data){ setProducts(prev => prev.map(p => p.id === id ? { ...p, ...data } : p)); setEditing(null) }
  function removeProduct(id){ setProducts(prev => prev.filter(p => p.id !== id)); setCart(prev => prev.filter(item => item.id !== id)) }

  function addToCart(product){
    setCart(prev => {
      const found = prev.find(i => i.id === product.id)
      if(found) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      return [{ id: product.id, title: product.title, price: product.price, qty: 1 }, ...prev]
    })
  }

  function updateCart(id, qty){ setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i).filter(i => i.qty > 0)) }

  function clearAll(){ setProducts([]); setCart([]); setOrders([]); setAddress(null); localStorage.clear() }

  function placeOrder(paymentInfo){
    if(cart.length === 0) return alert('Seu carrinho está vazio.')
    const now = new Date().toISOString()
    const total = cart.reduce((s,i)=> s + i.price * i.qty, 0)
    const deliveryDays = Math.floor(Math.random()*6) + 2
    const estimatedDelivery = new Date(Date.now() + deliveryDays*24*60*60*1000).toISOString()
    const order = { id: cryptoRandomId(), date: now, items: cart, total, payment: { method: 'Cartão', details: paymentInfo }, address, deliveryDays, estimatedDelivery, status: 'Pedido em preparação para envio' }
    setOrders(prev => [order, ...prev])
    setCart([])
    return order
  }

  return (
    <BrowserRouter>
      <div className="app">
        <header className="topbar">
          <div className="brand-wrap">
            <div className="brand-mark">
              <img src="/src/assets/logo.svg" alt="Plugado" style={{height:36}} />
            </div>
            <div className="brand"><span>Plugado</span></div>
          </div>

          <nav className="nav">
            <Link to="/" className="navlink">🏬 Produtos</Link>
            <Link to="/history" className="navlink">📜 Minhas Compras</Link>
            <Link to="/checkout" className="navlink">💳 Checkout</Link>
            <div style={{marginLeft:12}}>
              <button className="btn btn-ghost" onClick={()=>clearAll()}>Limpar</button>
            </div>
          </nav>
        </header>

        <main className="container">
          <Routes>
            <Route path="/" element={
              <div style={{display:'flex', gap:16, width:'100%'}}>
                <section className="left" style={{flex:1}}>
                  <ProductForm
                    onAdd={addProduct}
                    onUpdate={updateProduct}
                    editing={editing}
                    onCancel={()=>setEditing(null)}
                  />
                  <ProductList
                    products={products}
                    onEdit={(p)=>setEditing(p)}
                    onDelete={removeProduct}
                    onAddToCart={addToCart}
                  />
                </section>

                <aside className="right">
                  <Cart cart={cart} onUpdateCart={updateCart} />
                </aside>
              </div>
            } />

            <Route path="/checkout" element={<Checkout cart={cart} address={address} setAddress={setAddress} onPlaceOrder={placeOrder} />} />
            <Route path="/history" element={<OrderHistory orders={orders} />} />
          </Routes>
        </main>

        <footer className="footer">
          <small>Direitos Reservados — Byte & Box</small>
        </footer>
      </div>
    </BrowserRouter>
  )
}
