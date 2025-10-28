import React from "react"
import {useNavigate, useLocation } from "react-router-dom"
import { Sidebar } from "../AdminPages/sidebar"


export const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed)
  }
  const handleViewChange = (view: string) => {
    navigate(`/my-admin/${view}`)
  }

  // Get current view from URL
  const getCurrentView = () => {
    const path = location.pathname.split("/").pop()
    return path || "dashboard"
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={toggleSidebar}
        onViewChange={handleViewChange}
        currentView={getCurrentView()}
      />

      <main className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? "ml-20" : "ml-64"}`}>{children}</main>
    </div>
  )
}