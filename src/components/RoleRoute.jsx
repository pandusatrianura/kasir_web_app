import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ALLOWED_ROUTES, getUserRole } from '../config/rbac'

const RoleRoute = ({ children }) => {
    const { user, loading } = useAuth()
    const location = useLocation()

    if (loading) {
        return <div>Loading...</div>
    }

    if (!user) {
        return <Navigate to="/login" replace />
    }

    const userRole = getUserRole(user)
    const allowed = ALLOWED_ROUTES[userRole] || []

    // Check if current path is allowed
    // We need to handle exact matches or sub-paths if necessary.
    // For now, exact match against the list is fine as per Sidebar logic.
    // But what if URL has params like /products/123?
    // Current list is ['/products']. If user visits /products, allowed.
    // If user visits /products/123, logic below `allowed.includes` might fail.
    // User request: "example http://localhost:5173/checkout, http://localhost:5173/products"
    // So usually base paths.
    // Let's do `allowed.some(route => location.pathname.startsWith(route))`?
    // Sidebar uses `item.path` which is simple.
    // Let's stick to simple includes for now unless user has dynamic routes.
    // Wait, `Dashboard` is `/dashboard`. `Categories` is `/categories`.
    // Sidebar logic: `currentAllowed.includes(item.path)`.
    // So explicit paths.

    const isAllowed = allowed.includes(location.pathname)

    if (!isAllowed) {
        console.warn(`Access Denied: Role ${userRole} tried to access ${location.pathname}`)
        return <Navigate to="/unauthorized" replace />
    }

    return children
}

export default RoleRoute
