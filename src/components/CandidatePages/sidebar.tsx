import type React from "react"
import { Divider } from "@heroui/react"
import { Icon } from "@iconify/react"
import { useNavigate, Link } from "react-router-dom";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onViewChange: (view: "dashboard" | "auth" | "upcoming" | "completed" | "my-assessments") => void;
  currentView: "dashboard" | "auth" | "upcoming" | "completed" | "my-assessments";
}

interface MenuItem {
  icon: string;
  label: string;
  view?: "dashboard" | "auth" | "upcoming" | "completed" | "my-assessments";
  isActive?: boolean;
  onClick?: () => void;
  badge?: {
    count: number;
    color: string;
  };
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle, onViewChange, currentView }) => {

  const navigate = useNavigate()
  const candidateName = localStorage.getItem("userName") || "Candidate"
  const candidateEmail = localStorage.getItem("candidateEmail") || "candidate@example.com"

  const handleSignOut = () => {
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("userRole")
    localStorage.removeItem("userName")
    navigate("/login")
  }

  const menuItems: MenuItem[] = [
    {
      icon: "lucide:layout-dashboard",
      label: "Dashboard",
      view: "dashboard",
      isActive: currentView === "dashboard"
    },
    {
      icon: "lucide:clipboard-list",
      label: "My Assessments",
      view: "my-assessments",
      isActive: currentView === "my-assessments",
      badge: { count: 0, color: "bg-blue-500" }
    },
    {
      icon: "lucide:check-circle",
      label: "Completed",
      view: "completed",
      isActive: currentView === "completed",
      badge: { count: 2, color: "bg-green-500" }
    },
    {
      icon: "lucide:calendar",
      label: "Upcoming",
      view: "upcoming",
      isActive: currentView === "upcoming",
      badge: { count: 0, color: "bg-yellow-500" }
    },
  ]

  const accountItems: MenuItem[] = [
    { icon: "lucide:user", label: "Profile" },
    { icon: "lucide:log-out", label: "Sign Out" },
  ];

  const stats = [
    { label: "Total Attempts", value: "2", color: "bg-blue-500" },
    { label: "Avg. Score", value: "0%", color: "bg-green-500" },
    { label: "Pending", value: "0", color: "bg-yellow-500" },
  ];

  return (
    <aside
      className={`fixed left-0 top-0 z-40 h-screen bg-gradient-to-b from-primary-600 to-primary-800 text-white transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}
    >
      <div className="px-4 py-4 text-center mt-20">
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2">
          <Icon icon="lucide:user" width={24} className="text-blue-600" />
        </div>
        {!collapsed && (
          <>
            <h3 className="font-semibold text-sm">{candidateName}</h3>
            <p className="text-xs text-blue-100 break-words">{candidateEmail}</p>
            <div className="mt-2 inline-block px-2 py-1 bg-cyan-400 text-blue-900 text-xs font-semibold rounded">
              Candidate
            </div>
          </>
        )}
      </div>
      <Divider className="my-4 bg-white/20" />

      <nav className="mt-10 px-3">
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link
                to={item.view === "dashboard" ? "/candidate/dashboard" : item.view === "my-assessments" ? "/candidate/my-assessments" : item.view === "completed" ? "/candidate/completed" : item.view === "upcoming" ? "/candidate/upcoming" : "/candidate/dashboard"}
                className={`flex items-center justify-between rounded-lg p-3 ${
                  item.isActive
                    ? 'bg-primary-700 text-white'
                    : 'text-white/80 hover:bg-primary-700 hover:text-white'
                } ${collapsed ? 'justify-center' : ''}`}
                onClick={() => {
                  if (item.view) {
                    onViewChange(item.view);
                  }
                  if (item.onClick) {
                    item.onClick();
                  }
                }}
              >
                <div className="flex items-center">
                  <Icon icon={item.icon} width={20} />
                  {!collapsed && <span className="ml-3">{item.label}</span>}
                </div>
                {!collapsed && item.badge && (
                  <span className={`${item.badge.color} text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center`}>
                    {item.badge.count}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="absolute bottom-20 w-full px-3">
        <Divider className="my-4 bg-white/20" />
        <p className="text-xs">ACCOUNT</p>
        <ul className="space-y-2">
          {accountItems.map((item, index) => (
            <li key={index}>
              <a
                href="#"
                className={`flex items-center rounded-lg p-3 ${
                  item.isActive
                    ? 'bg-primary-700 text-white'
                    : 'text-white/80 hover:bg-primary-700 hover:text-white'
                } ${collapsed ? 'justify-center' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  if (item.label === "Profile") {
                    window.open("https://assessment.zecdata.com/django-admin/");
                  } else if (item.label === "Sign Out") {
                    handleSignOut();
                  } else {
                    if (item.view) onViewChange(item.view);
                    if (item.onClick) item.onClick();
                  }
                }}
              >
                <Icon icon={item.icon} width={20} />
                {!collapsed && <span className="ml-3">{item.label}</span>}
              </a>
            </li>
          ))}
        </ul>

        {!collapsed && (
          <>
            <Divider className="my-4 bg-white/20" />
            <div className="space-y-2">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center justify-between">
                  <p className="text-sm">{stat.label}</p>
                  <span className={`${stat.color} text-white text-xs font-bold rounded-full px-2 py-1 min-w-[40px] text-center`}>
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </aside>
  )
}