import React, { useContext } from 'react'
import { NavLink, useSearchParams } from 'react-router'
import { ContactContext } from '../../Context/ContactContext'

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

export default function ContactList() {
  const { contacts, escribiendo } = useContext(ContactContext)
  const [searchParams] = useSearchParams()
  const q = (searchParams.get('q') || '').trim().toLowerCase()

  const visibles = contacts
    .filter(contact => contact.nombre.toLowerCase().includes(q))
    .sort((a, b) => (b.ultimoMovimiento || 0) - (a.ultimoMovimiento || 0))

  if (visibles.length === 0) {
    return <p className="empty-list">No se encontraron chats</p>
  }

  return (
    <ul className="contact-list">
      {visibles.map(contact => {
        const ultimo = contact.mensajes[contact.mensajes.length - 1]
        const noLeidos = contact.noLeidos || 0
        let preview = 'Sin mensajes'

        if (escribiendo[contact.id]) {
          preview = 'escribiendo...'
        } else if (ultimo) {
          preview = contact.esGrupo && ultimo.autor !== 'YO'
            ? ultimo.autor + ': ' + ultimo.contenido
            : ultimo.contenido
        }

        return (
          <li key={contact.id}>
            <NavLink
              to={'/contact/' + contact.id}
              className={({ isActive }) =>
                'contact-item' + (isActive ? ' active' : '')
              }
            >
              <span
                className={'avatar avatar-' + (Number(contact.id) % 4)}
                aria-hidden="true"
              >
                {contact.esGrupo ? <GroupIcon /> : iniciales(contact.nombre)}
              </span>
              <span className="contact-info">
                <strong className="contact-name">{contact.nombre}</strong>
                <span className={'contact-preview' + (escribiendo[contact.id] ? ' typing' : '')}>
                  {preview}
                </span>
              </span>
              {noLeidos > 0 && (
                <span className="badge">
                  {noLeidos}
                  <span className="sr-only"> mensajes sin leer</span>
                </span>
              )}
            </NavLink>
          </li>
        )
      })}
    </ul>
  )
}