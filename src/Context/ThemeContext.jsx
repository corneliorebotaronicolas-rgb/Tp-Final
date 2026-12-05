import { createContext, useEffect, useState } from "react"

export const ThemeContext = createContext()

const THEME_KEY = 'tp_tema'

function temaInicial() {
    try {
        const guardado = localStorage.getItem(THEME_KEY)
        if (guardado === 'claro' || guardado === 'oscuro') {
            return guardado
        }
    } catch {
        // si no se puede leer, usamos la preferencia del sistema
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'oscuro'
    }
    return 'claro'
}

export function ThemeContextProvider(props) {
    const [theme, setTheme] = useState(temaInicial)

    useEffect(() => {
        document.documentElement.dataset.theme = theme === 'oscuro' ? 'dark' : 'light'
        try {
            localStorage.setItem(THEME_KEY, theme)
        } catch {
            // si no se puede guardar, el tema dura hasta recargar
        }
    }, [theme])

    const providerValues = {
        theme: theme,
        setTheme: setTheme
    }

    return (
        <ThemeContext.Provider value={providerValues}>
            {props.children}
        </ThemeContext.Provider>
    )
}