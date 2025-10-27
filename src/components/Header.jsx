import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'

export default function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/', { replace: true })
  }

  const linkClass = ({ isActive }) =>
    `text-sm px-3 py-2 rounded ${isActive ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-blue-50'}`

  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <div
              className="text-2xl font-bold text-blue-600 cursor-pointer"
              onClick={() => navigate('/dashboard')}
            >
              Admin Panel Z
            </div>

            <nav className="hidden md:flex items-center gap-2">
              <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
              <NavLink to="/users" className={linkClass}>Users</NavLink>
              <NavLink to="/notes" className={linkClass}>Notes</NavLink>
              <NavLink to="/analytics" className={linkClass}>Analytics</NavLink>
              <NavLink to="/weather" className={linkClass}>Weather</NavLink>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-700 hidden sm:block">Hello, <span className="font-medium">{user?.name || user?.username}</span></div>
            <button
              onClick={handleLogout}
              className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
