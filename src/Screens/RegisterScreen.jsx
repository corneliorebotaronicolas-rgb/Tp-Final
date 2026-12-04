import React, { useContext, useState } from 'react'
import { Link, Navigate } from 'react-router'
import { AuthContext } from '../Context/AuthContext'

export default function RegisterScreen() {
  const { user, register } = useContext(AuthContext)
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (user) {
    return <Navigate to="/" replace />
  }

  function handleSubmit(event) {
    event.preventDefault()
    const resultado = register(nombre, email, password)
    if (!resultado.ok) {
      setError(resultado.error)
    }
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Crear cuenta</h1>

        <label htmlFor="register-nombre">Nombre</label>
        <input
          id="register-nombre"
          type="text"
          autoComplete="name"
          required
          value={nombre}
          onChange={(event) => setNombre(event.target.value)}
        />

        <label htmlFor="register-email">Correo electrónico</label>
        <input
          id="register-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <label htmlFor="register-password">Contraseña</label>
        <input
          id="register-password"
          type="password"
          autoComplete="new-password"
          required
          minLength={6}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        {error && <p role="alert" className="auth-error">{error}</p>}

        <button type="submit">Registrarme</button>
        <p>
          ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
        </p>
      </form>
    </main>
  )
}