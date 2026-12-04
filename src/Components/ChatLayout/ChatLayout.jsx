import React from 'react'
import { Outlet } from 'react-router'
import Sidebar from '../Sidebar/Sidebar'

export default function ChatLayout() {
  return (
    <div>
      <Sidebar />
      <main>
        <Outlet />
      </main>
    </div>
  )
}
