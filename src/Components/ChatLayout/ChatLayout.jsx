import React from 'react'
import { Outlet, useMatch } from 'react-router'
import Sidebar from '../Sidebar/Sidebar'

export default function ChatLayout() {
  const chatAbierto = useMatch('/contact/:contact_id/*')

  return (
    <div className={chatAbierto ? 'chat-layout chat-open' : 'chat-layout'}>
      <Sidebar />
      <main className="chat-panel">
        <Outlet />
      </main>
    </div>
  )
}