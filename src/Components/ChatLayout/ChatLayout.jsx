import React from 'react'
import { Outlet } from 'react-router'
import Sidebar from '../Sidebar/Sidebar'

export default function ChatLayout() {
  return (
    <div className="chat-layout">
      <Sidebar />
      <main className="chat-panel">
        <Outlet />
      </main>
    </div>
  )
}