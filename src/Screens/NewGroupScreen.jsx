import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ContactContext } from '../Context/ContactContext'

export default function NewGroupScreen() {
  const { contacts, addGroup } = useContext(ContactContext)
  const [nombre, setNombre] = useState('')
  const [seleccionados, setSeleccionados] = useState([])
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const individuales = contacts.filter(c => !c.esGrupo)

  function toggleMiembro(nombreContacto) {
    setSeleccionados(prev =>
      prev.includes(nombreContacto)
        ? prev.filter(n => n !== nombreContacto)
        : [...prev, nombreContacto]
    )
  }

  function handleSubmit(event) {
    event.preventDefault()
    const resultado = addGroup(nombre, seleccionados)
    if (!resultado.ok) {
      setError(resultado.error)
      return
    }
    navigate('/contact/' + resultado.id)
  }

  if (individuales.length < 2) {
    return (
      <div className="new-contact">
        <Link to="/" className="back-link">← Chats</Link>
        <div className="form-card">
          <h1>Nuevo grupo</h1>
          <p>Necesitás al menos 2 contactos para armar un grupo.</p>
          <Link to="/nuevo">Agregar un contacto</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="new-contact">
      <Link to="/" className="back-link">← Chats</Link>
      <form className="form-card" onSubmit={handleSubmit}>
        <h1>Nuevo grupo</h1>

        <label htmlFor="grupo-nombre">Nombre del grupo</label>
        <input
          id="grupo-nombre"
          type="text"
          required
          maxLength={30}
          value={nombre}
          onChange={(event) => setNombre(event.target.value)}
        />

        <fieldset className="members">
          <legend>Participantes (elegí al menos 2)</legend>
          {individuales.map(contacto => (
            <label key={contacto.id} className="member">
              <input
                type="checkbox"
                checked={seleccionados.includes(contacto.nombre)}
                onChange={() => toggleMiembro(contacto.nombre)}
              />
              {contacto.nombre}
            </label>
          ))}
        </fieldset>

        {error && <p role="alert" className="auth-error">{error}</p>}

        <button type="submit">Crear grupo</button>
        <Link to="/">Cancelar</Link>
      </form>
    </div>
  )
}