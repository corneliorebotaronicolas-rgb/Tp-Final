import React, { useContext } from 'react'
import { ContactContext } from '../../Context/ContactContext'
import { NavLink, useLocation, useSearchParams } from 'react-router'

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
            width="22"
            height="22"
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

function ultimoMensajeTexto(contact) {
    if (contact.mensajes.length === 0) {
        return ''
    }
    const ultimo = contact.mensajes[contact.mensajes.length - 1]
    if (contact.esGrupo) {
        const quien = ultimo.autor === 'YO' ? 'Vos' : ultimo.autor
        return quien + ': ' + ultimo.contenido
    }
    return ultimo.contenido
}

export default function ContactList() {
    const { contacts, escribiendo } = useContext(ContactContext)

    const [searchParams] = useSearchParams()
    const { search } = useLocation()
    const q = (searchParams.get('q') || '').trim().toLowerCase()

    if(contacts.length === 0){
        return <span>No hay contactos agregados</span>
    }

    const ordenados = [...contacts].sort(
        (a, b) => (b.ultimoMovimiento || 0) - (a.ultimoMovimiento || 0)
    )

    const contactListJSX = []

    for(const contact of ordenados){
        if(q !== '' && !contact.nombre.toLowerCase().includes(q)){
            continue
        }

        const quienEscribe = escribiendo[contact.id]
        let vistaPrevia = ultimoMensajeTexto(contact)
        if (quienEscribe) {
            vistaPrevia = contact.esGrupo
                ? quienEscribe + ' está escribiendo...'
                : 'escribiendo...'
        }

        const sinLeer = contact.noLeidos || 0

        contactListJSX.push(
            <NavLink
                key={contact.id}
                to={'/contact/' + contact.id + search}
                className={({ isActive }) =>
                    isActive ? 'contact-item active' : 'contact-item'
                }
            >
                <span
                    className={'avatar avatar-' + (Number(contact.id) % 4)}
                    aria-hidden="true"
                >
                    {contact.esGrupo ? <GroupIcon /> : iniciales(contact.nombre)}
                </span>
                <div className="contact-info">
                    <h2>{contact.nombre}</h2>
                    <p className={quienEscribe ? 'typing' : undefined}>
                        {vistaPrevia}
                    </p>
                    <div className="time">{contact.ultima_conexion}</div>
                </div>
                {sinLeer > 0 && (
                    <span className="badge">
                        <span aria-hidden="true">{sinLeer}</span>
                        <span className="sr-only">{sinLeer} mensajes sin leer</span>
                    </span>
                )}
            </NavLink>
        )
    }

    if(contactListJSX.length === 0){
        return <span>No se encontraron chats</span>
    }

    return (
        <div className="contact-list">
            {contactListJSX}
        </div>
    )
}