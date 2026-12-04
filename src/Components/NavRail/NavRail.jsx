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

function claseItem(activo) {
  return activo ? 'nav-item active' : 'nav-item'
}

const svgProps = {
  viewBox: '0 0 24 24',
  width: 24,
  height: 24,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true
}

export default function NavRail() {
  const { user, logout } = useContext(AuthContext)
  const { pathname } = useLocation()

  const enChats =
    pathname === '/' || pathname === '/home' || pathname.startsWith('/contact')
  const enLlamadas = pathname === '/llamadas'
  const enNuevo = pathname === '/nuevo'
  const enGrupo = pathname === '/grupo/nuevo'
  const enAjustes = pathname === '/ajustes'

  return (
    <nav className="nav-rail" aria-label="Navegación principal">
      <div className="nav-top">
        <Link
          to="/"
          className={claseItem(enChats)}
          aria-label="Chats"
          aria-current={enChats ? 'page' : undefined}
          title="Chats"
        >
          <svg {...svgProps}>
            <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </Link>

        <Link
          to="/llamadas"
          className={claseItem(enLlamadas)}
          aria-label="Llamadas"
          aria-current={enLlamadas ? 'page' : undefined}
          title="Llamadas"
        >
          <svg {...svgProps}>
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </Link>

        <Link
          to="/nuevo"
          className={claseItem(enNuevo)}
          aria-label="Nuevo chat"
          aria-current={enNuevo ? 'page' : undefined}
          title="Nuevo chat"
        >
          <svg {...svgProps}>
            <path d="M12 5v14M5 12h14" />
          </svg>
        </Link>

        <Link
          to="/grupo/nuevo"
          className={claseItem(enGrupo)}
          aria-label="Nuevo grupo"
          aria-current={enGrupo ? 'page' : undefined}
          title="Nuevo grupo"
        >
          <svg {...svgProps}>
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        </Link>
      </div>

      <div className="nav-bottom">
        <Link
          to="/ajustes"
          className={claseItem(enAjustes)}
          aria-label="Ajustes"
          aria-current={enAjustes ? 'page' : undefined}
          title="Ajustes"
        >
          <svg {...svgProps}>
            <line x1="4" y1="21" x2="4" y2="14" />
            <line x1="4" y1="10" x2="4" y2="3" />
            <line x1="12" y1="21" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12" y2="3" />
            <line x1="20" y1="21" x2="20" y2="16" />
            <line x1="20" y1="12" x2="20" y2="3" />
            <line x1="1" y1="14" x2="7" y2="14" />
            <line x1="9" y1="8" x2="15" y2="8" />
            <line x1="17" y1="16" x2="23" y2="16" />
          </svg>
        </Link>

        <button
          type="button"
          className="nav-item"
          onClick={logout}
          aria-label="Cerrar sesión"
          title="Cerrar sesión"
        >
          <svg {...svgProps}>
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