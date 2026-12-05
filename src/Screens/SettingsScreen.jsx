import React, { useContext, useState } from 'react'
import { Link } from 'react-router'
import { AuthContext } from '../Context/AuthContext'
import { ContactContext } from '../Context/ContactContext'
import { ThemeContext } from '../Context/ThemeContext'

export default function SettingsScreen() {
  const { user, updateName } = useContext(AuthContext)
  const { resetContacts } = useContext(ContactContext)
  const { theme, setTheme } = useContext(ThemeContext)
  const [nombre, setNombre] = useState(user ? user.nombre : '')
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')
  const [confirmando, setConfirmando] = useState(false)

  function handleNombre(event) {
    event.preventDefault()
    const resultado = updateName(nombre)
    if (!resultado.ok) {
      setError(resultado.error)
      setMensaje('')
      return
    }
    setError('')
    setMensaje('Nombre actualizado')
  }

  function handleReset() {
    resetContacts()
    setConfirmando(false)
    setError('')
    setMensaje('Chats restablecidos a los datos de ejemplo')
  }

  return (
    <div className="settings">
      <Link to="/" className="back-link">← Chats</Link>
      <h1>Ajustes</h1>

      <form className="form-card" onSubmit={handleNombre}>
        <h2>Tu perfil</h2>
        <p>Correo: {user?.email}</p>
        <label htmlFor="ajuste-nombre">Nombre</label>
        <input
          id="ajuste-nombre"
          type="text"
          required
          maxLength={30}
          value={nombre}
          onChange={(event) => setNombre(event.target.value)}
        />
        <button type="submit">Guardar nombre</button>
      </form>

      <div className="form-card" role="radiogroup" aria-labelledby="tema-titulo">
        <h2 id="tema-titulo">Apariencia</h2>
        <label className="member">
          <input
            type="radio"
            name="tema"
            value="claro"
            checked={theme === 'claro'}
            onChange={() => setTheme('claro')}
          />
          Tema claro
        </label>
        <label className="member">
          <input
            type="radio"
            name="tema"
            value="oscuro"
            checked={theme === 'oscuro'}
            onChange={() => setTheme('oscuro')}
          />
          Tema oscuro
        </label>
      </div>

      <div className="form-card">
        <h2>Datos de la app</h2>
        <p>
          Vuelve los chats y contactos a los datos de ejemplo. Se borran los
          mensajes y contactos que agregaste.
        </p>
        {confirmando ? (
          <>
            <p><strong>¿Seguro? Esta acción no se puede deshacer.</strong></p>
            <button type="button" className="danger" onClick={handleReset}>
              Sí, restablecer
            </button>
            <button type="button" onClick={() => setConfirmando(false)}>
              Cancelar
            </button>
          </>
        ) : (
          <button type="button" className="danger" onClick={() => setConfirmando(true)}>
            Restablecer chats
          </button>
        )}
      </div>

      {error && <p role="alert" className="auth-error">{error}</p>}
      {mensaje && <p role="status" className="ok-message">{mensaje}</p>}
    </div>
  )
}
