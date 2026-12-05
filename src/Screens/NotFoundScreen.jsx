import React from 'react'
import { Link } from 'react-router'

export default function NotFoundScreen() {
  return (
    <main className="auth-page">
      <div className="auth-card not-found">
        <h1>404</h1>
        <p>No encontramos la página que buscás.</p>
        <Link to="/">Ir a los chats</Link>
      </div>
    </main>
  )
}