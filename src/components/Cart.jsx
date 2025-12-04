import React from 'react'
import { Link } from 'react-router-dom'

export default function Cart({ cart, onUpdateCart }){
  const total = cart.reduce((s,i)=> s + i.price * i.qty, 0)
  return (
    <div className="cart card">
      <h2>Carrinho</h2>
      {cart.length === 0 ? <div className="empty">Seu carrinho está vazio.</div> : (
        <div>
          <ul>
            {cart.map(item => (
              <li key={item.id} className="cart-item">
                <div>
                  <strong>{item.title}</strong>
                  <div>R$ {Number(item.price).toFixed(2)}</div>
                </div>
                <div className="qty">
                  <button onClick={()=>onUpdateCart(item.id, item.qty - 1)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={()=>onUpdateCart(item.id, item.qty + 1)}>+</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-footer">
            <strong>Total: R$ {Number(total).toFixed(2)}</strong>
          </div>
          <div style={{marginTop:8}}><Link to="/checkout" className="btn">Ir para Checkout</Link></div>
        </div>
      )}
    </div>
  )
}
