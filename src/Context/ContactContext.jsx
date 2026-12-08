import { createContext, useCallback, useEffect, useRef, useState } from "react"
import { initialContactState } from "../data/contactData"
import { generarRespuesta, personaDe } from "../data/bot"

export const ContactContext = createContext()

const CONTACTS_KEY = 'tp_contactos'

function leerContactos() {
    try {
        const guardados = JSON.parse(localStorage.getItem(CONTACTS_KEY))
        if (Array.isArray(guardados)) {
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
    const [escribiendo, setEscribiendo] = useState({})
    const chatAbiertoRef = useRef(null)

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

    const openChat = useCallback((contact_id) => {
        chatAbiertoRef.current = contact_id
        setContacts(prev => {
            const haySinLeer = prev.some(
                c => Number(c.id) === Number(contact_id) && c.noLeidos > 0
            )
            if (!haySinLeer) {
                return prev
            }
            return prev.map(c =>
                Number(c.id) === Number(contact_id) ? { ...c, noLeidos: 0 } : c
            )
        })
    }, [])

    const closeChat = useCallback(() => {
        chatAbiertoRef.current = null
    }, [])

    function agregarMensaje(contact_id, mensaje, entrante = false) {
        const ahora = Date.now()
        const sinLeer =
            entrante && Number(chatAbiertoRef.current) !== Number(contact_id)

        setContacts(prev => prev.map(contact => {
            if(Number(contact.id) === Number(contact_id)){
                const previos = contact.noLeidos || 0
                return {
                    ...contact,
                    mensajes: [...contact.mensajes, mensaje],
                    ultimoMovimiento: ahora,
                    noLeidos: sinLeer ? previos + 1 : previos
                }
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
        let autorRespuesta = 'Contacto'
        if (contacto) {
            if (contacto.esGrupo && contacto.miembros.length > 0) {
                autorRespuesta = contacto.miembros[
                    Math.floor(Math.random() * contacto.miembros.length)
                ]
            } else {
                autorRespuesta = contacto.nombre
            }
        }

        const respuesta = generarRespuesta({
            persona: personaDe(autorRespuesta),
            texto: contenido,
            mensajes: contacto ? contacto.mensajes : [],
            nombreBot: autorRespuesta
        })

        const demora = 1500 + Math.max(1500, Math.min(respuesta.texto.length * 40, 3000))

        setTimeout(() => marcarVistos(contact_id), 1000)

        setTimeout(() => {
            setEscribiendo(prev => ({ ...prev, [contact_id]: autorRespuesta }))
        }, 1500)

        setTimeout(() => {
            setEscribiendo(prev => {
                const copia = { ...prev }
                delete copia[contact_id]
                return copia
            })
            agregarMensaje(contact_id, {
                autor: autorRespuesta,
                contenido: respuesta.texto,
                estado: 'VISTO',
                fecha: horaActual(),
                tema: respuesta.tema,
                nombreUsuario: respuesta.nombre
            }, true)
        }, demora)
    }

    function addContact(nombre, estado) {
        const nombreLimpio = nombre.trim()
        const existe = contacts.some(
            c => c.nombre.toLowerCase() === nombreLimpio.toLowerCase()
        )
        if (existe) {
            return { ok: false, error: 'Ya tenés un contacto con ese nombre' }
        }

        const nuevoId = contacts.reduce(
            (max, c) => Math.max(max, Number(c.id)), 0
        ) + 1

        const nuevo = {
            nombre: nombreLimpio,
            id: nuevoId,
            ultima_conexion: 'En línea',
            estado: estado.trim() || 'Hola! Estoy usando Whatsapp.',
            mensajes: [],
            ultimoMovimiento: Date.now(),
            noLeidos: 0
        }
        setContacts(prev => [...prev, nuevo])
        return { ok: true, id: nuevoId }
    }

    function addGroup(nombre, miembros) {
        const nombreLimpio = nombre.trim()
        if (nombreLimpio === '') {
            return { ok: false, error: 'Poné un nombre para el grupo' }
        }
        if (miembros.length < 2) {
            return { ok: false, error: 'Elegí al menos 2 participantes' }
        }
        const existe = contacts.some(
            c => c.nombre.toLowerCase() === nombreLimpio.toLowerCase()
        )
        if (existe) {
            return { ok: false, error: 'Ya existe un chat con ese nombre' }
        }

        const nuevoId = contacts.reduce(
            (max, c) => Math.max(max, Number(c.id)), 0
        ) + 1

        const nuevo = {
            nombre: nombreLimpio,
            id: nuevoId,
            esGrupo: true,
            miembros: miembros,
            ultima_conexion: `${miembros.length + 1} participantes`,
            estado: 'Grupo',
            mensajes: [],
            ultimoMovimiento: Date.now(),
            noLeidos: 0
        }
        setContacts(prev => [...prev, nuevo])
        return { ok: true, id: nuevoId }
    }

    function clearChat(contact_id) {
        setContacts(prev => prev.map(contact =>
            Number(contact.id) === Number(contact_id)
                ? { ...contact, mensajes: [], noLeidos: 0 }
                : contact
        ))
    }

    function deleteContact(contact_id) {
        setContacts(prev => prev.filter(
            contact => Number(contact.id) !== Number(contact_id)
        ))
    }

    function resetContacts() {
        setContacts(initialContactState)
    }

    const providerValues = {
        contacts: contacts,
        escribiendo: escribiendo,
        getContactById: getContactById,
        addMessage: addMessage,
        addContact: addContact,
        addGroup: addGroup,
        clearChat: clearChat,
        deleteContact: deleteContact,
        resetContacts: resetContacts,
        openChat: openChat,
        closeChat: closeChat
    }
    return (
        <ContactContext.Provider value={providerValues}>
            {props.children}
        </ContactContext.Provider>
    )
}