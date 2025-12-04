import React, { useState, useEffect } from 'react'

export default function AddressForm({ address, setAddress }){
  const [cep, setCep] = useState('')
  const [street, setStreet] = useState('')
  const [number, setNumber] = useState('')
  const [neighborhood, setNeighborhood] = useState('')
  const [city, setCity] = useState('')
  const [state, setState] = useState('')

  useEffect(()=>{
    if(address){
      setCep(address.cep || '')
      setStreet(address.street || '')
      setNumber(address.number || '')
      setNeighborhood(address.neighborhood || '')
      setCity(address.city || '')
      setState(address.state || '')
    }
  },[address])

  function save(e){
    e?.preventDefault()
    const a = { cep, street, number, neighborhood, city, state }
    setAddress(a)
    alert('Endereço salvo localmente.')
  }

  return (
    <div className="card" style={{padding:12}}>
      <h3>Endereço de entrega</h3>
      <form onSubmit={save} className="product-form">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
          <label>CEP
            <input value={cep} onChange={e=>setCep(e.target.value)} placeholder="00000-000" />
          </label>
          <label>Número
            <input value={number} onChange={e=>setNumber(e.target.value)} placeholder="123" />
          </label>
          <label>Rua
            <input value={street} onChange={e=>setStreet(e.target.value)} placeholder="Rua Exemplo" />
          </label>
          <label>Bairro
            <input value={neighborhood} onChange={e=>setNeighborhood(e.target.value)} placeholder="Centro" />
          </label>
          <label>Cidade
            <input value={city} onChange={e=>setCity(e.target.value)} placeholder="Teresina" />
          </label>
          <label>Estado
            <input value={state} onChange={e=>setState(e.target.value)} placeholder="PI" />
          </label>
        </div>

        <div className="form-actions" style={{marginTop:8}}>
          <button className="btn" onClick={save} type="button">Salvar Endereço</button>
        </div>
      </form>
    </div>
  )
}
