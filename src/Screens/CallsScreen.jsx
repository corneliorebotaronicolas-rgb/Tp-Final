import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ContactContext } from '../Context/ContactContext'

function iniciales(nombre) {
  return nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(palabra => palabra[0].toUpperCase())
    .join('')
}

function formatear(segundos) {
  const minutos = String(Math.floor(segundos / 60)).padStart(2, '0')
  const resto = String(segundos % 60).padStart(2, '0')
  return `${minutos}:${resto}`
}

export default function CallsScreen() {
  const { contacts } = useContext(ContactContext)
  const [llamando, setLlamando] = useState(null)
  const [conectado, setConectado] = useState(false)
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    if (!llamando) {
      return
    }
    const espera = setTimeout(() => setConectado(true), 3000)
    return () => clearTimeout(espera)
  }, [llamando])

  useEffect(() => {
    if (!conectado) {
      return
    }
    const cronometro = setInterval(() => setSegundos(s => s + 1), 1000)
    return () => clearInterval(cronometro)
  }, [conectado])

  function iniciarLlamada(contacto) {
    setSegundos(0)
    setConectado(false)
    setLlamando(contacto)
  }

  function terminarLlamada() {
    setLlamando(null)
    setConectado(false)
    setSegundos(0)
  }

  if (llamando) {
    return (
      <div className="call-screen" role="dialog" aria-label={'Llamada con ' + llamando.nombre}>
        <span
          className={'avatar avatar-large avatar-' + (Number(llamando.id) % 4)}
          aria-hidden="true"
        >
          {iniciales(llamando.nombre)}
        </span>
        <h1>{llamando.nombre}</h1>
        <p>{conectado ? 'En llamada ' + formatear(segundos) : 'Llamando...'}</p>
        <button type="button" className="hangup" onClick={terminarLlamada}>
          Terminar llamada
        </button>
        <small>Llamada simulada: no se transmite audio.</small>
      </div>
    )
  }

  return (
    <div className="calls">
      <Link to="/" className="back-link">← Chats</Link>
      <h1>Llamadas</h1>
      {contacts.length === 0 && <p>No hay contactos para llamar.</p>}
      <ul className="calls-list">
        {contacts.map(contacto => (
          <li key={contacto.id}>
            <span
              className={'avatar avatar-' + (Number(contacto.id) % 4)}
              aria-hidden="true"
            >
              {iniciales(contacto.nombre)}
            </span>
            <span className="calls-name">{contacto.nombre}</span>
            <button
              type="button"
              onClick={() => iniciarLlamada(contacto)}
              aria-label={'Llamar a ' + contacto.nombre}
            >
              Llamar
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}