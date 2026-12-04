import { createContext, useEffect, useState } from "react"
import { initialContactState } from "../data/contactData"

export const ContactContext = createContext()

const CONTACTS_KEY = 'tp_contactos'

const RESPUESTAS = [
    'Dale, perfecto!',
    'Jaja, buenísimo',
    'Ahora no puedo, te escribo más tarde',
    'Contame más',
    'Me parece bien',
    'Está bien, gracias!'
]

function leerContactos() {
    try {
        const guardados = JSON.parse(localStorage.getItem(CONTACTS_KEY))
        if (Array.isArray(guardados) && guardados.length > 0) {
            return guardados
        }
    } catch {
        // si falla la lectura, usamos los datos de ejemplo
    }
    return initialContactState
}

function horaActual() {
    const hora = new Date().toLocaleTimeString('es-AR', {
        hour: '2-digit',
        minute: '2-digit'
    })
    return `Hoy a las ${hora}`
}

export function ContactContextProvider(props) {
    const [contacts, setContacts] = useState(leerContactos)

    useEffect(() => {
        try {
            localStorage.setItem(CONTACTS_KEY, JSON.stringify(contacts))
        } catch {
            // si no se puede guardar, los datos duran hasta recargar
        }
    }, [contacts])

    function getContactById(contact_id){
        for(const contact of contacts){
            if(Number(contact.id) === Number(contact_id)){
                return contact
            }
        }
        return null
    }

    function agregarMensaje(contact_id, mensaje) {
        setContacts(prev => prev.map(contact => {
            if(Number(contact.id) === Number(contact_id)){
                return { ...contact, mensajes: [...contact.mensajes, mensaje] }
            }
            return contact
        }))
    }

    function marcarVistos(contact_id) {
        setContacts(prev => prev.map(contact => {
            if(Number(contact.id) === Number(contact_id)){
                return {
                    ...contact,
                    mensajes: contact.mensajes.map(m =>
                        m.autor === 'YO' ? { ...m, estado: 'VISTO' } : m
                    )
                }
            }
            return contact
        }))
    }

    function addMessage(contact_id, contenido){
        agregarMensaje(contact_id, {
            autor: 'YO',
            contenido: contenido,
            estado: 'RECIBIDO',
            fecha: horaActual()
        })

        const contacto = getContactById(contact_id)
        const nombre = contacto ? contacto.nombre : 'Contacto'

        setTimeout(() => marcarVistos(contact_id), 1000)
        setTimeout(() => {
            const respuesta = RESPUESTAS[Math.floor(Math.random() * RESPUESTAS.length)]
            agregarMensaje(contact_id, {
                autor: nombre,
                contenido: respuesta,
                estado: 'VISTO',
                fecha: horaActual()
            })
        }, 2500)
    }

    const providerValues = {
        contacts: contacts,
        getContactById: getContactById,
        addMessage: addMessage
    }
    return (
        <ContactContext.Provider value={providerValues}>
            {props.children}
        </ContactContext.Provider>
    )
}