import { createContext, useState } from "react"

export const AuthContext = createContext()

const USUARIOS_KEY = 'tp_usuarios'
const SESION_KEY = 'tp_sesion'

const usuarioDemo = {
    nombre: 'Usuario Demo',
    email: 'demo@demo.com',
    password: '123456'
}

function leerUsuariosGuardados() {
    try {
        const guardados = JSON.parse(localStorage.getItem(USUARIOS_KEY))
        return Array.isArray(guardados) ? guardados : []
    } catch {
        return []
    }
}

function leerSesion() {
    try {
        return JSON.parse(localStorage.getItem(SESION_KEY))
    } catch {
        return null
    }
}

export function AuthContextProvider(props) {
    const [user, setUser] = useState(leerSesion)

    function iniciarSesion(usuario) {
        const sesion = { nombre: usuario.nombre, email: usuario.email }
        setUser(sesion)
        try {
            localStorage.setItem(SESION_KEY, JSON.stringify(sesion))
        } catch {
            // si el navegador no deja guardar, la sesión dura hasta recargar
        }
    }

    function register(nombre, email, password) {
        const emailLimpio = email.trim().toLowerCase()
        const guardados = leerUsuariosGuardados()
        const existe =
            emailLimpio === usuarioDemo.email ||
            guardados.some(u => u.email === emailLimpio)

        if (existe) {
            return { ok: false, error: 'Ya existe una cuenta con ese correo' }
        }

        const nuevo = { nombre: nombre.trim(), email: emailLimpio, password: password }
        try {
            localStorage.setItem(USUARIOS_KEY, JSON.stringify([...guardados, nuevo]))
        } catch {
            // si no se puede guardar, la cuenta vale solo para esta sesión
        }
        iniciarSesion(nuevo)
        return { ok: true }
    }

    function login(email, password) {
        const emailLimpio = email.trim().toLowerCase()
        const usuarios = [usuarioDemo, ...leerUsuariosGuardados()]
        const encontrado = usuarios.find(
            u => u.email === emailLimpio && u.password === password
        )

        if (!encontrado) {
            return { ok: false, error: 'Correo o contraseña incorrectos' }
        }

        iniciarSesion(encontrado)
        return { ok: true }
    }

    function logout() {
        setUser(null)
        try {
            localStorage.removeItem(SESION_KEY)
        } catch {
            // nada que hacer si el navegador no deja borrar
        }
    }

        function updateName(nuevoNombre) {
        const nombreLimpio = nuevoNombre.trim()
        if (nombreLimpio === '') {
            return { ok: false, error: 'El nombre no puede estar vacío' }
        }

        const guardados = leerUsuariosGuardados()
        const actualizados = guardados.map(u =>
            u.email === user.email ? { ...u, nombre: nombreLimpio } : u
        )
        try {
            localStorage.setItem(USUARIOS_KEY, JSON.stringify(actualizados))
        } catch {
            // si no se puede guardar, el cambio dura hasta cerrar sesión
        }
        iniciarSesion({ nombre: nombreLimpio, email: user.email })
        return { ok: true }
    }

    function resetContacts() {
        setContacts(initialContactState)
    }

        const providerValues = {
        contacts: contacts,
        getContactById: getContactById,
        addMessage: addMessage,
        addContact: addContact,
        resetContacts: resetContacts
    }

    return (
        <AuthContext.Provider value={providerValues}>
            {props.children}
        </AuthContext.Provider>
    )
}