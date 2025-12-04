import React, { useEffect, useState } from 'react'

export default function ProductForm({ onAdd, onUpdate, editing, onCancel }){
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [desc, setDesc] = useState('')
  const [stock, setStock] = useState(0)
  const [image, setImage] = useState('')

  useEffect(()=>{
    if(editing){
      setTitle(editing.title || '')
      setPrice(editing.price || '')
      setDesc(editing.description || '')
      setStock(editing.stock || 0)
      setImage(editing.image || '')
    } else {
      setTitle(''); setPrice(''); setDesc(''); setStock(0); setImage('')
    }
  },[editing])

  function submit(e){
    e.preventDefault()
    const data = { title: title.trim(), price: parseFloat(price || 0), description: desc.trim(), stock: Number(stock), image: image.trim() }
    if(!data.title) return alert('Informe o título do produto.')
    if(editing && editing.id){
      onUpdate(editing.id, data)
    } else {
      onAdd(data)
    }
    setTitle(''); setPrice(''); setDesc(''); setStock(0); setImage('')
  }

  return (
    <form className="product-form card" onSubmit={submit}>
      <h2>{editing && editing.id ? 'Editar Produto' : 'Cadastrar Produto'}</h2>

      <label>Título
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Ex: Camiseta Azul" />
      </label>

      <label>Preço (R$)
        <input value={price} onChange={e=>setPrice(e.target.value)} placeholder="59.90" />
      </label>

      <label>Descrição
        <input value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Descrição curta" />
      </label>

      <div style={{display:'flex',gap:8}}>
        <label style={{flex:1}}>Estoque
          <input value={stock} onChange={e=>setStock(e.target.value)} placeholder="10" />
        </label>

        <label style={{width:180}}>Imagem (URL)
          <input value={image} onChange={e=>setImage(e.target.value)} placeholder="https://..." />
        </label>
      </div>

      <div className="form-actions">
        <button className="btn" type="submit">{editing && editing.id ? 'Salvar' : 'Adicionar'}</button>
        {editing && <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancelar</button>}
      </div>
    </form>
  )
}
