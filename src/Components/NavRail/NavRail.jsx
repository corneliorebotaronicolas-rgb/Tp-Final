import React, { useContext } from 'react'
import { Link, useLocation } from 'react-router'
import { AuthContext } from '../../Context/AuthContext'

function iniciales(nombre) {
  if (!nombre) {
    return '?'
  }
  return nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(palabra => palabra[0].toUpperCase())
    .join('')
}

export default function NavRail() {
  const { user, logout } = useContext(AuthContext)
  const { pathname } = useLocation()
  const enNuevo = pathname === '/nuevo'

  return (
    <nav className="nav-rail" aria-label="Navegación principal">
      <div className="nav-top">
        <Link
          to="/"
          className={enNuevo ? 'nav-item' : 'nav-item active'}
          aria-label="Chats"
          title="Chats"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </Link>

        <Link
          to="/nuevo"
          className={enNuevo ? 'nav-item active' : 'nav-item'}
          aria-label="Nuevo chat"
          title="Nuevo chat"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </Link>
      </div>

      <div className="nav-bottom">
        <button
          type="button"
          className="nav-item"
          onClick={logout}
          aria-label="Cerrar sesión"
          title="Cerrar sesión"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </button>

        <span
          className="avatar avatar-0"
          role="img"
          aria-label={'Sesión iniciada como ' + (user?.nombre || 'usuario')}
          title={user?.nombre}
        >
          {iniciales(user?.nombre)}
        </span>
      </div>
    </nav>
  )
}