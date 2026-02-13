import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { Sun, Moon, ChevronDown, LogOut } from 'lucide-react'

const Layout = ({ children }) => {
  const { theme, toggleTheme } = useTheme()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumbs">
            <h1>Kasir App</h1>
          </div>
          <div className="actions">
            <button onClick={toggleTheme} className="theme-toggle" title="Toggle Theme">
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            <div className="user-menu">
              <button className="user-btn">
                <span className="user-name">Hi, {user?.name || user?.email || 'User'}</span>
                <ChevronDown size={16} />
              </button>
              <div className="dropdown-menu">
                <button onClick={handleLogout} className="dropdown-item">
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </div>
          </div>
        </header>
        <div className="page-content">
          {children || <Outlet />}
        </div>
      </main>

      <style>{`
        .app-container {
          display: flex;
          min-height: 100vh;
        }
        .main-content {
          margin-left: 250px; /* Sidebar width */
          flex: 1;
          display: flex;
          flex-direction: column;
          transition: margin-left 0.3s;
        }
        .topbar {
          height: 64px;
          background-color: var(--color-surface);
          border-bottom: 1px solid var(--color-border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 2rem;
          position: sticky;
          top: 0;
          z-index: 10;
        }
        .topbar h1 {
            font-size: 1.2rem;
            font-weight: 600;
        }
        .theme-toggle {
          background: none;
          border: none;
          color: var(--color-text);
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.2s;
        }
        .theme-toggle:hover {
          background-color: var(--color-bg);
        }

        .actions {
            display: flex;
            align-items: center;
            gap: 1rem;
        }

        .user-menu {
            position: relative;
        }
        .user-btn {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            background: none;
            border: none;
            color: var(--color-text);
            font-weight: 500;
            cursor: pointer;
            padding: 0.5rem;
            border-radius: var(--radius-md);
            transition: background-color 0.2s;
        }
        .user-btn:hover {
            background-color: var(--color-bg);
        }
        .dropdown-menu {
            position: absolute;
            top: 100%;
            right: 0;
            margin-top: 0.5rem;
            background-color: var(--color-surface);
            border: 1px solid var(--color-border);
            border-radius: var(--radius-md);
            box-shadow: var(--shadow-lg);
            padding: 0.5rem;
            min-width: 150px;
            display: none;
            z-index: 100;
        }
        /* Bridge the gap so mouse doesn't leave the hover area */
        .dropdown-menu::before {
            content: '';
            position: absolute;
            top: -0.5rem;
            left: 0;
            width: 100%;
            height: 0.5rem;
        }
        .user-menu:hover .dropdown-menu {
            display: block;
        }
        .dropdown-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            width: 100%;
            padding: 0.5rem 1rem;
            background: none;
            border: none;
            color: var(--color-danger);
            cursor: pointer;
            text-align: left;
            border-radius: var(--radius-sm);
            font-size: 0.9rem;
        }
        .dropdown-item:hover {
            background-color: var(--color-bg);
        }
        .page-content {
          padding: 2rem;
          flex: 1;
          background-color: var(--color-bg);
          overflow-y: auto;
        }
        
        @media (max-width: 768px) {
          .sidebar {
            transform: translateX(-100%);
            z-index: 50;
            transition: transform 0.3s;
          }
          .sidebar.open {
            transform: translateX(0);
          }
          .main-content {
            margin-left: 0;
          }
          /* We'll need a mobile toggle button later */
        }
      `}</style>
    </div>
  )
}

export default Layout
