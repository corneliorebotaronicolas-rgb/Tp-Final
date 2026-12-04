import React, { useContext, useState } from 'react'
import { Link, Navigate } from 'react-router'
import { AuthContext } from '../Context/AuthContext'

export function LoginScreen() {
  const { user, login } = useContext(AuthContext)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (user) {
    return <Navigate to="/" replace />
  }

  function handleSubmit(event) {
    event.preventDefault()
    const resultado = login(email, password)
    if (!resultado.ok) {
      setError(resultado.error)
    }
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Iniciar sesión</h1>

        <label htmlFor="login-email">Correo electrónico</label>
        <input
          id="login-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <label htmlFor="login-password">Contraseña</label>
        <input
          id="login-password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        {error && <p role="alert" className="auth-error">{error}</p>}

        <button type="submit">Entrar</button>
        <p>
          ¿No tenés cuenta? <Link to="/register">Registrate</Link>
        </p>
        <p className="auth-hint">
          Usuario de prueba: demo@demo.com / 123456
        </p>
      </form>
    </main>
  )
}


