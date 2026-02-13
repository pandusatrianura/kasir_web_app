import React, { createContext, useContext, useState, useEffect } from 'react'
import { api, API_KEY } from '../services/api'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [token, setToken] = useState(localStorage.getItem('token'))
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (token) {
            // Decode user from token or fetch profile if an endpoint exists.
            // Since we don't have a specific "get profile" endpoint documented that uses the token widely for user info (other than login response),
            // we might persist the user object in localStorage too, or just rely on the token validity.
            // For now, let's assume if token exists, we are "logged in". 
            // We can try to decode the token if it's JWT but let's just restore basic state.
            const savedUser = localStorage.getItem('user')
            if (savedUser) {
                setUser(JSON.parse(savedUser))
            }
        }
        setLoading(false)
    }, [token])

    const login = async (email, password) => {
        try {
            const data = await api('/api/auth/login', {
                method: 'POST',
                body: JSON.stringify({ email, password }),
                returnFullResponse: true
            })

            const { data: responseData, message } = data
            const { token: newToken, user: userData } = responseData

            setToken(newToken)
            setUser(userData)
            localStorage.setItem('token', newToken)
            localStorage.setItem('user', JSON.stringify(userData))

            return { success: true, message }
        } catch (error) {
            return { success: false, message: error.message }
        }
    }

    const logout = async () => {
        try {
            const { status } = await api('/api/auth/logout', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'X-API-Key': API_KEY
                },
                includeStatus: true
            })

            if (status === 200) {
                setToken(null)
                setUser(null)
                localStorage.removeItem('token')
                localStorage.removeItem('user')

                // Clear all cookies
                document.cookie.split(";").forEach((c) => {
                    document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
                });
            }
        } catch (error) {
            console.error('Logout failed:', error)
            // Optional: User might want to force logout on error, but requirement says "if http status code 200"
            // For safety/usability, we might want to at least show an error or force logout anyway?
            // The prompt says "if http status code 200, ALSO clear local jwt..." implying strict condition.
            // I will stick to the prompt. If it fails (e.g. 500 or 401), we do NOT clear local state.
            // WAIT - if 401 (unauthorized), api.js might redirect or throw.
            // If it throws, we land here.
        }
    }

    return (
        <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated: !!token, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
