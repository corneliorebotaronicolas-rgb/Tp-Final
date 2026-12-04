import React from 'react'
import { Outlet, useLocation } from 'react-router'
import NavRail from '../NavRail/NavRail'
import Sidebar from '../Sidebar/Sidebar'

export default function ChatLayout() {
  const { pathname } = useLocation()
  const enLista = pathname === '/' || pathname === '/home'

  return (
    <div className={enLista ? 'chat-layout' : 'chat-layout chat-open'}>
      <NavRail />
      <Sidebar />
      <main className="chat-panel">
        <Outlet />
      </main>
    </div>
  )
}