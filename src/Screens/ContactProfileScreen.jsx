import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ContactDetailContext } from '../Context/ContactDetailContext'
import { ContactContext } from '../Context/ContactContext'

function iniciales(nombre) {
  return nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(palabra => palabra[0].toUpperCase())
    .join('')
}

function GroupIcon() {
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
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

export default function ContactProfileScreen() {
  const { contact_selected } = useContext(ContactDetailContext)
  const { clearChat, deleteContact, openChat, closeChat } = useContext(ContactContext)
  const [accion, setAccion] = useState(null)
  const [aviso, setAviso] = useState('')
  const navigate = useNavigate()

  const contactId = contact_selected ? contact_selected.id : null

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
  const cantidad = contact_selected.mensajes.length

  function confirmar() {
    if (accion === 'vaciar') {
      clearChat(contact_selected.id)
      setAviso('Chat vaciado')
      setAccion(null)
    } else if (accion === 'eliminar') {
      deleteContact(contact_selected.id)
      navigate('/')
    }
  }

  return (
    <div className="profile">
      <Link to={'/contact/' + contact_selected.id}>← Volver al chat</Link>

      <div className="profile-card">
        <span
          className={'avatar avatar-large avatar-' + (Number(contact_selected.id) % 4)}
          aria-hidden="true"
        >
          {esGrupo ? <GroupIcon /> : iniciales(contact_selected.nombre)}
        </span>
        <h1>{contact_selected.nombre}</h1>
        {!esGrupo && <p>{contact_selected.estado}</p>}

        <dl className="profile-data">
          <dt>{esGrupo ? 'Tipo' : 'Última conexión'}</dt>
          <dd>{esGrupo ? 'Grupo' : contact_selected.ultima_conexion}</dd>

          <dt>Mensajes en el chat</dt>
          <dd>{cantidad}</dd>

          {esGrupo && (
            <>
              <dt>Integrantes</dt>
              <dd>{contact_selected.miembros.join(', ')} y vos</dd>
            </>
          )}
        </dl>
      </div>

      <div className="form-card">
        <h2>Acciones</h2>

        {accion ? (
          <>
            <p role="alert">
              <strong>
                {accion === 'vaciar'
                  ? '¿Vaciar todos los mensajes de este chat?'
                  : '¿Eliminar este chat y su historial?'}
              </strong>{' '}
              Esta acción no se puede deshacer.
            </p>
            <button type="button" className="danger" onClick={confirmar}>
              {accion === 'vaciar' ? 'Sí, vaciar' : 'Sí, eliminar'}
            </button>
            <button type="button" className="secondary" onClick={() => setAccion(null)}>
              Cancelar
            </button>
          </>
        ) : (
          <>
            {cantidad > 0 && (
              <button
                type="button"
                className="secondary"
                onClick={() => { setAviso(''); setAccion('vaciar') }}
              >
                Vaciar chat
              </button>
            )}
            <button
              type="button"
              className="danger"
              onClick={() => { setAviso(''); setAccion('eliminar') }}
            >
              Eliminar chat
            </button>
          </>
        )}
      </div>

      {aviso && <p role="status" className="ok-message">{aviso}</p>}
    </div>
  )
}