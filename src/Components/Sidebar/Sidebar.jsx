import React from 'react'
import { Link, useSearchParams } from 'react-router'
import ContactList from '../ContactList/ContactList'

export default function Sidebar() {
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') || ''

  function handleChange(event) {
    const value = event.target.value
    if (value === '') {
      setSearchParams({}, { replace: true })
    } else {
      setSearchParams({ q: value }, { replace: true })
    }
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>Whatsapp Web</h1>
      </div>
      <div className="search">
        <label htmlFor="buscador">Buscar un chat</label>
        <input
          id="buscador"
          type="search"
          placeholder="Buscar un chat"
          value={q}
          onChange={handleChange}
        />
      </div>
      <Link to="/nuevo" className="new-chat-link">+ Nuevo chat</Link>
      <ContactList />
    </aside>
  )
}