/* Este contexto provee un contacto en particular */
/* Este contexto funciona a nivel de router */

import { createContext, useContext } from "react";
import { Outlet, useParams } from "react-router";
import { ContactContext } from "./ContactContext";

export const ContactDetailContext = createContext()

export function ContactDetailContextProvider() {
    const parametros_url = useParams()

    const contactContextValues = useContext(ContactContext)
    const contact_selected = contactContextValues.getContactById(
        parametros_url.contact_id
    )

    const providerValues = {
        contact_selected: contact_selected
    }
    return (
        <ContactDetailContext.Provider
            value={providerValues}
        >
            <Outlet />
        </ContactDetailContext.Provider>
    )
}