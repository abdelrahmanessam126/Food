import React from 'react'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router-dom'

export default function FirstLayout() {
  return (
    <>
     <div className="flex min-h-screen bg-slate-200">
      <Sidebar />
      <div className="flex-1 p-6 overflow-y-auto">
        <Outlet />
      </div>
    </div>
    </>
  )
}
