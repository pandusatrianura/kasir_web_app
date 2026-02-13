import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Layers, ShoppingCart, Tag, PieChart, LogOut, FolderTree, Package, FileText } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { ALLOWED_ROUTES, getUserRole } from '../config/rbac'

const Sidebar = () => {
  const { pathname } = useLocation()
  const { logout, user } = useAuth()
  const navigate = useNavigate()

  // Determine user role and normalize to handle potential case sensitivity
  const userRole = getUserRole(user)

  // No change needed here, just confirming I don't need to patch filtering logic if variable names match. found
  const currentAllowed = ALLOWED_ROUTES[userRole] || []

  // Debug log to trace what's happening
  console.log('Sidebar Debug:', { userRole, currentAllowed, user })

  const navItems = [
    { icon: <LayoutDashboard size={20} />, name: 'Dashboard', path: '/dashboard' },
    { icon: <FolderTree size={20} />, name: 'Categories', path: '/categories' },
    { icon: <Package size={20} />, name: 'Products', path: '/products' },
    { icon: <ShoppingCart size={20} />, name: 'Checkout', path: '/checkout' },
    { icon: <FileText size={20} />, name: 'Reports', path: '/reports' },
  ]

  // Common names: LayoutDashboard, Layers, Tag, ShoppingCart, FileText/PieChart.

  const filteredNavItems = navItems.filter(item => {
    // If no role, hide everything (or maybe show dashboard?)
    if (!userRole) return false
    return currentAllowed.includes(item.path)
  })

  const isActive = (path) => pathname === path

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Kasir App</h2>
      </div>
      <nav className="sidebar-nav">
        {filteredNavItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
      <div className="sidebar-footer">
        <button onClick={logout} className="nav-item logout-btn">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>

      {/* Inline styles for now, will move to CSS later or use CSS modules */}
      <style>{`
        .sidebar {
          width: 250px;
          height: 100vh;
          background-color: var(--color-surface);
          border-right: 1px solid var(--color-border);
          display: flex;
          flex-direction: column;
          position: fixed;
          left: 0;
          top: 0;
        }
        .sidebar-header {
          padding: 1.5rem;
          border-bottom: 1px solid var(--color-border);
        }
        .sidebar-header h2 {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--color-primary);
        }
        .sidebar-nav {
          flex: 1;
          padding: 1rem 0;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .nav-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1.5rem;
          color: var(--color-text-muted);
          transition: all 0.2s;
          text-decoration: none;
          border-left: 3px solid transparent;
        }
        .nav-item:hover {
          background-color: var(--color-bg);
          color: var(--color-text);
          text-decoration: none;
        }
        .nav-item.active {
          background-color: var(--color-primary);
          color: white; /* Always white for active primary bg */
          /* Note: If primary is light, we might need dark text, but usually primary is dark enough or we use light text */
          /* Let's double check variables. indigo-500 is good with white. */
          border-left-color: var(--color-primary-hover); 
          /* Actually active usually changes bg opacity or something. 
             But solid primary is a strong choices. */
             background-color: rgba(99, 102, 241, 0.1);
             color: var(--color-primary);
             border-left-color: var(--color-primary);
        }
        .sidebar-footer {
          padding: 1rem;
          border-top: 1px solid var(--color-border);
        }
        .logout-btn {
          width: 100%;
          border: none;
          background: none;
          cursor: pointer;
          font-size: 1rem;
        }
        .logout-btn:hover {
          color: var(--color-danger);
          background-color: rgba(239, 68, 68, 0.1);
        }
      `}</style>
    </aside>
  )
}

export default Sidebar
