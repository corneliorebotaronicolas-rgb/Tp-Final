import { createContext, useState } from "react"
import { initialContactState } from "../data/contactData"

export const ContactContext = createContext()

export function ContactContextProvider(props) {
    const [contacts, setContacts] = useState(initialContactState)

    function getContactById(contact_id){
        for(const contact of contacts){
            if(Number(contact.id) === Number(contact_id)){
                return contact
            }
        }
        return null
    }

    function addMessage(contact_id, contenido){
        const hora = new Date().toLocaleTimeString('es-AR', {
            hour: '2-digit',
            minute: '2-digit'
        })
        const new_message = {
            autor: 'YO',
            contenido: contenido,
            estado: 'RECIBIDO',
            fecha: `Hoy a las ${hora}`
        }
        setContacts(prev => prev.map(contact => {
            if(Number(contact.id) === Number(contact_id)){
                return { ...contact, mensajes: [...contact.mensajes, new_message] }
            }
            return contact
        }))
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