import type React from "react"
import { Routes, Route, Navigate, useNavigate } from "react-router-dom"
import { AuthPage } from "./components/auth-page"
import { AdminApp } from "./components/AdminApp"
import { CandidateApp } from "./components/CandidateApp"

// Protected Route Component with role-based redirect
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true"
  const userRole = localStorage.getItem("userRole")

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (userRole === "candidate") {
    return <Navigate to="/candidate/dashboard" replace />
  }

  if (userRole === "admin") {
    return <Navigate to="/my-admin/dashboard" replace />
  }

  return <>{children}</>
}

export default function App() {
  const navigate = useNavigate()
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true"
  const userRole = localStorage.getItem("userRole")

  const handleAuthSuccess = (role = "admin") => {
    localStorage.setItem("isAuthenticated", "true")
    localStorage.setItem("userRole", role)

    if (role === "candidate") {
      navigate("/candidate/dashboard")
    } else {
      navigate("/my-admin/dashboard")
    }
  }

  if (isAuthenticated && userRole === "candidate") {
    return <CandidateApp />
  }

  if (isAuthenticated && userRole === "admin") {
    return <AdminApp />
  }

  return (
    <Routes>
      <Route path="/login" element={<AuthPage onAuthSuccess={handleAuthSuccess} initialTab="login" />} />
      <Route path="/signup" element={<AuthPage onAuthSuccess={handleAuthSuccess} initialTab="signup" />} />
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
