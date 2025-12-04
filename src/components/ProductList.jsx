import React from 'react'
import ProductCard from './ProductCard.jsx'

export default function ProductList({ products, onEdit, onDelete, onAddToCart }){
  if(products.length === 0) return <div className="empty">Nenhum produto cadastrado.</div>
  return (
    <div className="product-list">
      {products.map(p => (
        <ProductCard key={p.id} product={p} onEdit={onEdit} onDelete={onDelete} onAddToCart={onAddToCart} />
      ))}
    </div>
  )
}
