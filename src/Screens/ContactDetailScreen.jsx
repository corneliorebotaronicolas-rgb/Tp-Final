import React, { useContext, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ContactDetailContext } from '../Context/ContactDetailContext'
import { ContactContext } from '../Context/ContactContext'

export default function ContactDetailScreen() {
  const { contact_selected } = useContext(ContactDetailContext)
  const { addMessage, openChat, closeChat, escribiendo } = useContext(ContactContext)
  const [texto, setTexto] = useState('')
  const finMensajes = useRef(null)

  const contactId = contact_selected ? contact_selected.id : null
  const cantidad = contact_selected ? contact_selected.mensajes.length : 0

  useEffect(() => {
    if (finMensajes.current) {
      finMensajes.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [cantidad, contactId])

  useEffect(() => {
    if (contactId === null) {
      return
    }
    openChat(contactId)
    return () => closeChat()
  }, [contactId, openChat, closeChat])

  if (!contact_selected) {
    return (
      <div className="empty-chat">
        <p>Contacto no encontrado</p>
        <Link to="/">Volver a los chats</Link>
      </div>
    )
  }

  const esGrupo = Boolean(contact_selected.esGrupo)
  const quienEscribe = escribiendo[contact_selected.id]

  function handleSubmit(event) {
    event.preventDefault()
    if (texto.trim() === '') {
      return
    }
    addMessage(contact_selected.id, texto.trim())
    setTexto('')
  }

  let encabezado
  if (quienEscribe) {
    encabezado = (
      <p className="typing" role="status">
        {esGrupo ? quienEscribe + ' está escribiendo...' : 'escribiendo...'}
      </p>
    )
  } else if (esGrupo) {
    encabezado = <p>{contact_selected.miembros.join(', ')} y vos</p>
  } else {
    encabezado = (
      <>
        <p>{contact_selected.estado}</p>
        <p>Última conexión: {contact_selected.ultima_conexion}</p>
      </>
    )
  }

  return (
    <div className="chat">
      <header className="chat-header">
        <Link to="/" className="back-link">← Chats</Link>
        <div className="chat-header-info">
          <h1>{contact_selected.nombre}</h1>
          {encabezado}
        </div>
        <Link to={'/contact/' + contact_selected.id + '/profile'} className="profile-link">
          Ver perfil
        </Link>
      </header>

      <div className="messages">
        {contact_selected.mensajes.map((mensaje, index) => {
          const esMio = mensaje.autor === 'YO'
          const visto = mensaje.estado === 'VISTO'
          return (
            <div
              key={index}
              className={esMio ? 'message own' : 'message'}
            >
              {esGrupo && !esMio && (
                <strong className="message-author">{mensaje.autor}</strong>
              )}
              <p>{mensaje.contenido}</p>
              <small>
                {mensaje.fecha}
                {esMio && (
                  <span
                    className={visto ? 'tick tick-visto' : 'tick'}
                    aria-label={visto ? 'Visto' : 'Recibido'}
                  >
                    {visto ? ' ✓✓' : ' ✓'}
                  </span>
                )}
              </small>
            </div>
          )
        })}
        <div ref={finMensajes} />
      </div>

      <form className="message-form" onSubmit={handleSubmit}>
        <label htmlFor="mensaje">Escribí un mensaje</label>
        <input
          id="mensaje"
          type="text"
          placeholder="Escribí un mensaje"
          value={texto}
          onChange={(event) => setTexto(event.target.value)}
        />
        <button type="submit">Enviar</button>
      </form>
    </div>
  )
}