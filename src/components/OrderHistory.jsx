import React from 'react'

export default function OrderHistory({ orders }){
  if(!orders || orders.length === 0) return <div className="empty">Você ainda não fez compras.</div>
  return (
    <div>
      <h2 style={{display:'flex',alignItems:'center',gap:8}}>📦 Minhas Compras</h2>
      <div style={{display:'grid', gap:12}}>
        {orders.map(o=>(
          <div key={o.id} className="card" style={{padding:12}}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <div>
                <strong>Pedido: {o.id}</strong>
                <div style={{fontSize:12,color:'var(--muted)'}}>{new Date(o.date).toLocaleString()}</div>
              </div>
              <div><strong>R$ {Number(o.total).toFixed(2)}</strong></div>
            </div>

            <ul style={{marginTop:8}}>
              {o.items.map(i=>(
                <li key={i.id} style={{display:'flex',justifyContent:'space-between',padding:'4px 0'}}>
                  <div>{i.title} x {i.qty}</div>
                  <div>R$ {Number(i.price * i.qty).toFixed(2)}</div>
                </li>
              ))}
            </ul>

            <div style={{marginTop:8}}>
              <small>Pagamento: {o.payment?.method}</small>
              <div style={{fontSize:12,color:'var(--muted)'}}>
                {o.address ? `${o.address.street || ''}, ${o.address.number || ''} - ${o.address.city || ''}` : ''}
              </div>
              <div style={{marginTop:8,fontWeight:600}}>Entrega prevista: {o.deliveryDays} dias úteis</div>
              <div style={{color:'#9aa4b2',marginTop:4}}>{o.status} 🚚</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
