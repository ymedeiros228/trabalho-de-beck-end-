import React, { useState } from 'react'
import AddressForm from './AddressForm.jsx'
import { useNavigate } from 'react-router-dom'

export default function Checkout({ cart, address, setAddress, onPlaceOrder }){
  const [name, setName] = useState('')
  const [card, setCard] = useState('')
  const [exp, setExp] = useState('')
  const [cvv, setCvv] = useState('')
  const navigate = useNavigate()

  const total = cart.reduce((s,i)=> s + i.price * i.qty, 0)

  function submit(e){
    e.preventDefault()
    if(cart.length === 0) return alert('Carrinho vazio.')
    if(!address) return alert('Informe o endereço de entrega.')
    const paymentInfo = { name, card: card ? '**** **** **** ' + card.slice(-4) : '', exp }
    const order = onPlaceOrder(paymentInfo)
    alert('Pagamento realizado! Pedido ID: ' + order.id)
    navigate('/history')
  }

  return (
    <div style={{display:'grid', gridTemplateColumns:'1fr 360px', gap:16, width:'100%'}}>
      <div>
        <h2>Finalizar Compra</h2>
        <div className="card" style={{padding:16}}>
          <h3>Resumo do pedido</h3>
          {cart.length === 0 ? <div className="empty">Carrinho vazio.</div> : (
            <div>
              <ul>
                {cart.map(i=>(
                  <li key={i.id} style={{display:'flex', justifyContent:'space-between', padding:'6px 0'}}>
                    <div>{i.title} x {i.qty}</div>
                    <div>R$ {Number(i.price * i.qty).toFixed(2)}</div>
                  </li>
                ))}
              </ul>
              <div style={{marginTop:8}}><strong>Total: R$ {Number(total).toFixed(2)}</strong></div>
            </div>
          )}
        </div>

        <form className="product-form card" onSubmit={submit} style={{marginTop:12}}>
          <h3>Pagamento</h3>
          <label>Nome no cartão
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="Nome como no cartão" />
          </label>
          <label>Número do cartão
            <input value={card} onChange={e=>setCard(e.target.value)} placeholder="4111222233334444" />
          </label>
          <div style={{display:'flex',gap:8}}>
            <label style={{flex:1}}>Validade (MM/AA)
              <input value={exp} onChange={e=>setExp(e.target.value)} placeholder="12/28" />
            </label>
            <label style={{width:120}}>CVV
              <input value={cvv} onChange={e=>setCvv(e.target.value)} placeholder="123" />
            </label>
          </div>

          <div className="form-actions">
            <button className="btn" type="submit">Finalizar Pedido</button>
          </div>
        </form>
      </div>

      <aside>
        <AddressForm address={address} setAddress={setAddress} />
      </aside>
    </div>
  )
}
