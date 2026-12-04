import React, { useContext, useState } from 'react'
import { ContactDetailContext } from '../Context/ContactDetailContext'
import { ContactContext } from '../Context/ContactContext'

export default function ContactDetailScreen() {
  const { contact_selected } = useContext(ContactDetailContext)
  const { addMessage } = useContext(ContactContext)
  const [texto, setTexto] = useState('')

  if (!contact_selected) {
    return <div>Contacto no encontrado</div>
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (texto.trim() === '') {
      return
    }
    addMessage(contact_selected.id, texto.trim())
    setTexto('')
  }

  return (
    <div>
      <h1>{contact_selected.nombre}</h1>
      <p>{contact_selected.estado}</p>
      <p>Última conexión: {contact_selected.ultima_conexion}</p>

      <h2>Mensajes</h2>
      {contact_selected.mensajes.map((mensaje, index) => (
        <div key={index}>
          <strong>{mensaje.autor}</strong>
          <p>{mensaje.contenido}</p>
          <small>{mensaje.fecha} - {mensaje.estado}</small>
        </div>
      ))}

      <form onSubmit={handleSubmit}>
        <label htmlFor="mensaje">Escribí un mensaje</label>
        <input
          id="mensaje"
          type="text"
          value={texto}
          onChange={(event) => setTexto(event.target.value)}
        />
        <button type="submit">Enviar</button>
      </form>
    </div>
  )
}