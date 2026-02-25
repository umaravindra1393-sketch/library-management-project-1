import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { LandingPage } from './pages/LandingPage'
import { Login } from './pages/auth/Login'
import { Register } from './pages/auth/Register'
import { AdminDashboard } from './pages/admin/AdminDashboard'
import { UserDashboard } from './pages/user/UserDashboard'
import { AuthLayout } from './components/layout/AuthLayout'
import { AdminLayout } from './components/layout/AdminLayout'
import { UserLayout } from './components/layout/UserLayout'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          {/* Add more admin routes here later */}
        </Route>

        <Route element={<UserLayout />}>
          <Route path="/dashboard" element={<UserDashboard />} />
          {/* Add more user routes here later */}
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App
