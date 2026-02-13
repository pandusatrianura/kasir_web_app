import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import RoleRoute from './components/RoleRoute'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Categories from './pages/Categories'
import Products from './pages/Products'
import Checkout from './pages/Checkout'
import Reports from './pages/Reports'

import Landing from './pages/Landing'
import Unauthorized from './pages/Unauthorized'

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* Modified routes to wrap with RoleRoute and use individual paths */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <RoleRoute>
                  <Layout>
                    <Dashboard />
                  </Layout>
                </RoleRoute>
              </ProtectedRoute>
            } />
            <Route path="/categories" element={
              <ProtectedRoute>
                <RoleRoute>
                  <Layout>
                    <Categories />
                  </Layout>
                </RoleRoute>
              </ProtectedRoute>
            } />
            <Route path="/products" element={
              <ProtectedRoute>
                <RoleRoute>
                  <Layout>
                    <Products />
                  </Layout>
                </RoleRoute>
              </ProtectedRoute>
            } />
            <Route path="/checkout" element={
              <ProtectedRoute>
                <RoleRoute>
                  <Layout>
                    <Checkout />
                  </Layout>
                </RoleRoute>
              </ProtectedRoute>
            } />
            <Route path="/reports" element={
              <ProtectedRoute>
                <RoleRoute>
                  <Layout>
                    <Reports />
                  </Layout>
                </RoleRoute>
              </ProtectedRoute>
            } />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
