import React, { useContext, useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ContactDetailContext } from '../Context/ContactDetailContext'
import { ContactContext } from '../Context/ContactContext'

const EMOJIS = [
  '😀', '😂', '🤣', '😊', '😍', '😘', '😎', '🤔',
  '😅', '😉', '🥳', '😢', '😭', '😡', '😴', '🤗',
  '👍', '👎', '👏', '🙏', '💪', '👋', '🤝', '🙌',
  '❤️', '💔', '🔥', '⭐', '🎉', '🎂', '✅', '❌',
  '🍕', '🍔', '☕', '🍺', '⚽', '🎮', '🎵', '📱'
]

function iniciales(nombre) {
  return nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(palabra => palabra[0].toUpperCase())
    .join('')
}

function Icono({ children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

function GroupIcon() {
  return (
    <Icono>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </Icono>
  )
}

function VideoIcon() {
  return (
    <Icono>
      <rect x="2" y="6" width="13" height="12" rx="2" />
      <path d="M15 10l7-4v12l-7-4z" />
    </Icono>
  )
}

function PhoneIcon() {
  return (
    <Icono>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.34 1.77.66 2.6a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.48-1.23a2 2 0 0 1 2.11-.45c.83.32 1.7.54 2.6.66A2 2 0 0 1 22 16.92z" />
    </Icono>
  )
}

function SearchIcon() {
  return (
    <Icono>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
    </Icono>
  )
}

function SmileIcon() {
  return (
    <Icono>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" y1="9" x2="9.01" y2="9" />
      <line x1="15" y1="9" x2="15.01" y2="9" />
    </Icono>
  )
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="5" r="2" />
      <circle cx="12" cy="12" r="2" />
      <circle cx="12" cy="19" r="2" />
    </svg>
  )
}

export default function ContactDetailScreen() {
  const { contact_selected } = useContext(ContactDetailContext)
  const { addMessage, openChat, closeChat, escribiendo } = useContext(ContactContext)
  const [texto, setTexto] = useState('')
  const [busquedaAbierta, setBusquedaAbierta] = useState(false)
  const [busqueda, setBusqueda] = useState('')
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [emojisAbiertos, setEmojisAbiertos] = useState(false)
  const finMensajes = useRef(null)
  const inputMensaje = useRef(null)
  const navigate = useNavigate()

  const contactId = contact_selected ? contact_selected.id : null
  const cantidad = contact_selected ? contact_selected.mensajes.length : 0

  useEffect(() => {
    if (finMensajes.current && !busquedaAbierta) {
      finMensajes.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [cantidad, contactId, busquedaAbierta])

  useEffect(() => {
    if (contactId === null) {
      return
    }
    openChat(contactId)
    return () => closeChat()
  }, [contactId, openChat, closeChat])

  useEffect(() => {
    setBusquedaAbierta(false)
    setBusqueda('')
    setMenuAbierto(false)
    setEmojisAbiertos(false)
  }, [contactId])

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
  const rutaPerfil = '/contact/' + contact_selected.id + '/profile'

  function handleSubmit(event) {
    event.preventDefault()
    if (texto.trim() === '') {
      return
    }
    addMessage(contact_selected.id, texto.trim())
    setTexto('')
    setEmojisAbiertos(false)
  }

  function agregarEmoji(emoji) {
    setTexto(actual => actual + emoji)
    if (inputMensaje.current) {
      inputMensaje.current.focus()
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      setEmojisAbiertos(false)
    }
  }

  function alternarBusqueda() {
    setMenuAbierto(false)
    setBusqueda('')
    setBusquedaAbierta(!busquedaAbierta)
  }

  function cerrarChat() {
    setMenuAbierto(false)
    navigate('/')
  }

  let estadoTexto
  if (quienEscribe) {
    estadoTexto = (
      <p className="typing" role="status">
        {esGrupo ? quienEscribe + ' está escribiendo...' : 'escribiendo...'}
      </p>
    )
  } else if (esGrupo) {
    estadoTexto = <p>{contact_selected.miembros.join(', ')} y vos</p>
  } else if (contact_selected.ultima_conexion === 'En línea') {
    estadoTexto = <p>en línea</p>
  } else {
    estadoTexto = <p>últ. vez {contact_selected.ultima_conexion}</p>
  }

  const termino = busqueda.trim().toLowerCase()
  const mensajesVisibles = contact_selected.mensajes
    .map((mensaje, index) => ({ mensaje, index }))
    .filter(item => item.mensaje.contenido.toLowerCase().includes(termino))

  return (
    <div className="chat">
      <header className="chat-header">
        <Link to="/" className="back-link" aria-label="Volver a los chats">←</Link>

        <Link
          to={rutaPerfil}
          className="header-profile"
          aria-label={'Ver perfil de ' + contact_selected.nombre}
        >
          <span
            className={'avatar avatar-' + (Number(contact_selected.id) % 4)}
            aria-hidden="true"
          >
            {esGrupo ? <GroupIcon /> : iniciales(contact_selected.nombre)}
          </span>
          <span className="chat-header-info">
            <h1>{contact_selected.nombre}</h1>
            {estadoTexto}
          </span>
        </Link>

        <div className="header-actions">
          <Link to="/llamadas" className="icon-btn hide-small" aria-label="Videollamada">
            <VideoIcon />
          </Link>
          <Link to="/llamadas" className="icon-btn" aria-label="Llamada">
            <PhoneIcon />
          </Link>
          <button
            type="button"
            className="icon-btn"
            aria-label="Buscar en el chat"
            aria-expanded={busquedaAbierta}
            onClick={alternarBusqueda}
          >
            <SearchIcon />
          </button>
          <div className="chat-menu-wrap">
            <button
              type="button"
              className="icon-btn"
              aria-label="Más opciones"
              aria-expanded={menuAbierto}
              onClick={() => setMenuAbierto(!menuAbierto)}
            >
              <MenuIcon />
            </button>
            {menuAbierto && (
              <ul className="chat-menu">
                <li>
                  <Link to={rutaPerfil}>Ver perfil</Link>
                </li>
                <li>
                  <button type="button" onClick={cerrarChat}>Cerrar chat</button>
                </li>
              </ul>
            )}
          </div>
        </div>
      </header>

      {busquedaAbierta && (
        <div className="chat-search">
          <label htmlFor="buscar-mensajes" className="sr-only">Buscar en el chat</label>
          <input
            id="buscar-mensajes"
            type="search"
            placeholder="Buscar mensajes"
            value={busqueda}
            onChange={(event) => setBusqueda(event.target.value)}
            autoFocus
          />
        </div>
      )}

      <div className="messages">
        {termino !== '' && mensajesVisibles.length === 0 && (
          <p className="empty-list">No se encontraron mensajes</p>
        )}
        {mensajesVisibles.map(({ mensaje, index }) => {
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

      <form className="message-form" onSubmit={handleSubmit} onKeyDown={handleKeyDown}>
        {emojisAbiertos && (
          <div className="emoji-panel" role="group" aria-label="Elegir emoji">
            {EMOJIS.map(emoji => (
              <button
                key={emoji}
                type="button"
                className="emoji-option"
                aria-label={'Agregar ' + emoji}
                onClick={() => agregarEmoji(emoji)}
              >
                {emoji}
              </button>
            ))}
          </div>
        )}
        <button
          type="button"
          className="icon-btn emoji-toggle"
          aria-label="Emojis"
          aria-expanded={emojisAbiertos}
          onClick={() => setEmojisAbiertos(!emojisAbiertos)}
        >
          <SmileIcon />
        </button>
        <label htmlFor="mensaje">Escribí un mensaje</label>
        <input
          id="mensaje"
          ref={inputMensaje}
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