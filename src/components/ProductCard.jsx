import React from 'react'

export default function ProductCard({ product, onEdit, onDelete, onAddToCart }){
  return (
    <div className="card">
      <div className="card-media">{product.image ? <img src={product.image} alt={product.title} /> : <div className="placeholder">{product.title[0]}</div>}</div>
      <div className="card-body">
        <h3 style={{display:'flex',alignItems:'center',gap:8}}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 7h16v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          {product.title}
        </h3>
        <p className="desc">{product.description}</p>
        <div className="meta">
          <strong>R$ {Number(product.price).toFixed(2)}</strong>
          <span>Estoque: {product.stock ?? 0}</span>
        </div>
        <div className="card-actions">
          <button className="btn" onClick={()=>onAddToCart(product)}>Adicionar ao carrinho</button>
          <button className="btn btn-lite" onClick={()=>onEdit(product)}>Editar</button>
          <button className="btn btn-danger" onClick={()=>onDelete(product.id)}>Remover</button>
        </div>
      </div>
    </div>
  )
}
