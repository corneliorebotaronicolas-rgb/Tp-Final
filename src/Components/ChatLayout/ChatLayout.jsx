import React from 'react'
import { Outlet, useMatch } from 'react-router'
import NavRail from '../NavRail/NavRail'
import Sidebar from '../Sidebar/Sidebar'

export default function ChatLayout() {
  const enContacto = useMatch('/contact/:contact_id/*')
  const enNuevo = useMatch('/nuevo')
  const panelAbierto = enContacto || enNuevo

  return (
    <div className={panelAbierto ? 'chat-layout chat-open' : 'chat-layout'}>
      <NavRail />
      <Sidebar />
      <main className="chat-panel">
        <Outlet />
      </main>
    </div>
  )
}