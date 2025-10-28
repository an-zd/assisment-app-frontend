import type React from "react"
import { useState } from "react"
import { Sidebar } from "./sidebar"
import { TopBar } from "./top-bar"
import {useNavigate, useLocation } from "react-router-dom"
interface CandidateLayoutProps {
  children: React.ReactNode
}

export const CandidateLayout: React.FC<CandidateLayoutProps> = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const navigate = useNavigate()
  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed)
  }

  const handleViewChange = (view: string) => {
    navigate(`/candidate/${view}`)
  }

    const getCurrentView = () => {
    const path = location.pathname.split("/").pop()
    return path || "dashboard"
  }

  return (
    <>
      <TopBar />
    <div className="flex min-h-screen bg-slate-50 mt-15 ">
      <Sidebar collapsed={sidebarCollapsed} onToggle={toggleSidebar} onViewChange={handleViewChange} currentView={getCurrentView()}/>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? "ml-20" : "ml-64"}`}>{children}</main>
    </div>
    </>
  )
}
