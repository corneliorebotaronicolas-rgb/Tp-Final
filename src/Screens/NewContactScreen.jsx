import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ContactContext } from '../Context/ContactContext'

export default function NewContactScreen() {
  const { addContact } = useContext(ContactContext)
  const [nombre, setNombre] = useState('')
  const [estado, setEstado] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()
    const resultado = addContact(nombre, estado)
    if (!resultado.ok) {
      setError(resultado.error)
      return
    }
    navigate('/contact/' + resultado.id)
  }

  return (
    <div className="new-contact">
      <Link to="/" className="back-link">← Chats</Link>
      <form className="form-card" onSubmit={handleSubmit}>
        <h1>Nuevo chat</h1>

        <label htmlFor="nuevo-nombre">Nombre del contacto</label>
        <input
          id="nuevo-nombre"
          type="text"
          required
          maxLength={30}
          value={nombre}
          onChange={(event) => setNombre(event.target.value)}
        />

        <label htmlFor="nuevo-estado">Estado (opcional)</label>
        <input
          id="nuevo-estado"
          type="text"
          maxLength={60}
          value={estado}
          onChange={(event) => setEstado(event.target.value)}
        />

        {error && <p role="alert" className="auth-error">{error}</p>}

        <button type="submit">Crear chat</button>
        <Link to="/">Cancelar</Link>
      </form>
    </div>
  )
}
