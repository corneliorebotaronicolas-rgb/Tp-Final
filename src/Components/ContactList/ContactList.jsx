import React, { useContext } from 'react'
import { ContactContext } from '../../Context/ContactContext'
import { Link, useLocation, useSearchParams } from 'react-router'

export default function ContactList() {
    const result = useContext(ContactContext)
    const contacts = result.contacts

    const [searchParams] = useSearchParams()
    const { search } = useLocation()
    const q = (searchParams.get('q') || '').trim().toLowerCase()

    if(contacts.length === 0){
        return <span>No hay contactos agregados</span>
    }

    const contactListJSX = []

    for(const contact of contacts){
        if(q !== '' && !contact.nombre.toLowerCase().includes(q)){
            continue
        }

        let ultimo_mensaje = ''
        if(contact.mensajes.length > 0){
            ultimo_mensaje = contact.mensajes[contact.mensajes.length - 1].contenido
        }

        contactListJSX.push(
            <Link
                key={contact.id}
                to={'/contact/' + contact.id + search}
                className="contact-item"
            >
                <h2>{contact.nombre}</h2>
                <p>{ultimo_mensaje}</p>
                <div className="time">{contact.ultima_conexion}</div>
            </Link>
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