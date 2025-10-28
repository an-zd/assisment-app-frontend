import React from "react";
import { Divider } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useNavigate,Link } from "react-router-dom";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onViewChange: (view: "dashboard" | "auth" | "candidates" | "questions" | "assessments" | "results" | "bulk-upload" | "add-candidate" | "create-assessment") => void;
  currentView: "dashboard" | "auth" | "candidates" | "questions" | "assessments" | "results" | "bulk-upload" | "add-candidate" | "create-assessment";
}

interface MenuItem {
  icon: string;
  label: string;
  view?: "dashboard" | "auth" | "candidates" | "questions" | "assessments" | "results" | "bulk-upload";
  isActive?: boolean;
  onClick?: () => void;
}


export const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle, onViewChange, currentView }) => {
  
  const navigate = useNavigate();
  const handleSignOut = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userRole");
    localStorage.removeItem("adminName");
    localStorage.removeItem("adminEmail");
    navigate("/login"); 
  }
  const menuItems: MenuItem[] = [
    {
      icon: "lucide:layout-dashboard",
      label: "Dashboard",
      view: "dashboard",
      isActive: currentView === "dashboard"
    },
    {
      icon: "lucide:users",
      label: "Candidates",
      view: "candidates",
      isActive: currentView === "candidates"
    },
    {
      icon: "lucide:database",
      label: "Question Bank",
      view: "questions",
      isActive: currentView === "questions"
    },
    {
      icon: "lucide:clipboard-list",
      label: "Assessments",
      view: "assessments",
      isActive: currentView === "assessments"
    },
    {
      icon: "lucide:bar-chart-2",
      label: "Results & Analytics",
      view: "results",
      isActive: currentView === "results"
    },
    {
      icon: "lucide:upload",
      label: "Bulk Upload",
      view: "bulk-upload",
      isActive: currentView === "bulk-upload"
    },
  ];

  const accountItems: MenuItem[] = [
    { icon: "lucide:user", label: "Profile" },
    { icon: "lucide:log-out", label: "Sign Out" },
  ];

  return (
    <aside
      className={`fixed left-0 top-0 z-40 h-screen bg-gradient-to-b from-primary-600 to-primary-800 text-white transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}
    >
      <div
        className="flex h-32 flex-col items-center justify-center px-4 cursor-pointer"
        onClick={onToggle}
      >
        {!collapsed && (
          <>
            <div className="-mt-15">
              <img
                src="https://zecdata.com/assets/zecdatalogo.webp"
                alt="Logo"
                className="w-50 h-50 object-contain"
              />
            </div>
            <div className="-mt-18">
              <span className="ext-sm text-center font-semibold tracking-wide">
                ASSESSMENT PLATFORM
              </span>
            </div>
          </>
        )}
        {collapsed && (
          <img
            src="/zecdatalogo.png"
            alt="Logo"
            className="w-10 h-10 object-contain"
          />
        )}
      </div>


      <nav className="mt-10 px-3">
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link
                to={item.view === "dashboard" ? "/my-admin/dashboard" : item.view === "candidates" ? "/my-admin/candidates" : item.view === "questions" ? "/my-admin/questions" : item.view === "assessments" ? "/my-admin/assessments" : item.view === "results" ? "/my-admin/results" : item.view === "bulk-upload" ? "/my-admin/bulk-upload" : "/my-admin/dashboard"}
                className={`flex items-center rounded-lg p-3 ${item.isActive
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
                <Icon icon={item.icon} width={20} />
                {!collapsed && <span className="ml-3">{item.label}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* <div className="absolute bottom-20 w-full px-3">
        <Divider className="my-4 bg-white/20" />
        <ul className="space-y-2">
          {accountItems.map((item, index) => (
            <li key={index}>
              <a
                href="#"
                className={`flex items-center rounded-lg p-3 ${item.isActive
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
                <Icon icon={item.icon} width={20} />
                {!collapsed && <span className="ml-3">{item.label}</span>}
              </a>
            </li>
          ))}
        </ul>
      </div> */}
      <div className="absolute bottom-20 w-full px-3">
        <Divider className="my-4 bg-white/20" />
        <ul className="space-y-2">
          {accountItems.map((item, index) => (
            <li key={index}>
              <a
                href="#"
                className={`flex items-center rounded-lg p-3 ${item.isActive
                    ? 'bg-primary-700 text-white'
                    : 'text-white/80 hover:bg-primary-700 hover:text-white'
                  } ${collapsed ? 'justify-center' : ''}`}
                onClick={() => {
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
      </div>
    </aside>
  );
};  


// import React from "react";
// import { Divider } from "@heroui/react";
// import { Icon } from "@iconify/react";
// import { Link } from "react-router-dom";

// interface SidebarProps {
//   collapsed: boolean;
//   onToggle: () => void;
//   onViewChange: (view: "dashboard" | "auth" | "candidates" | "questions" | "assessments" | "results" | "bulk-upload" | "add-candidate" | "create-assessment") => void;
//   currentView: "dashboard" | "auth" | "candidates" | "questions" | "assessments" | "results" | "bulk-upload" | "add-candidate" | "create-assessment";
// }

// interface MenuItem {
//   icon: string;
//   label: string;
//   view?: "dashboard" | "auth" | "candidates" | "questions" | "assessments" | "results" | "bulk-upload";
//   isActive?: boolean;
//   onClick?: () => void;
// }

// export const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle, onViewChange, currentView }) => {
//   const menuItems: MenuItem[] = [
//     {
//       icon: "lucide:layout-dashboard",
//       label: "Dashboard",
//       view: "dashboard",
//       isActive: currentView === "dashboard"
//     },
//     {
//       icon: "lucide:users",
//       label: "Candidates",
//       view: "candidates",
//       isActive: currentView === "candidates"
//     },
//     {
//       icon: "lucide:database",
//       label: "Question Bank",
//       view: "questions",
//       isActive: currentView === "questions"
//     },
//     {
//       icon: "lucide:clipboard-list",
//       label: "Assessments",
//       view: "assessments",
//       isActive: currentView === "assessments"
//     },
//     {
//       icon: "lucide:bar-chart-2",
//       label: "Results & Analytics",
//       view: "results",
//       isActive: currentView === "results"
//     },
//     {
//       icon: "lucide:upload",
//       label: "Bulk Upload",
//       view: "bulk-upload",
//       isActive: currentView === "bulk-upload"
//     },
//   ];

//   const accountItems: MenuItem[] = [
//     { icon: "lucide:user", label: "Profile" },
//     { icon: "lucide:log-out", label: "Sign Out" },
//   ];

//   return (
//     <aside 
//       className={`fixed left-0 top-0 z-40 h-screen bg-gradient-to-b from-primary-600 to-primary-800 text-white transition-all duration-300 ${collapsed ? 'w-20' : 'w-64' }`}
//     >
//       <div className="flex h-16 items-center justify-between px-4">
//         {!collapsed && (
//           <div className="font-semibold tracking-wider">
//             ASSESSMENT PLATFORM
//           </div>
//         )}
//         <button 
//           onClick={onToggle}
//           className={`rounded-lg p-1.5 hover:bg-primary-700 ${collapsed ? 'mx-auto' : ''}`}
//         >
//           <Icon icon={collapsed ? "lucide:chevron-right" : "lucide:chevron-left"} width={20} />
//         </button>
//       </div>

//       <nav className="mt-6 px-3">
//         <ul className="space-y-2">
//          {menuItems.map((item, index) => (
//             <li key={index}>
//               <Link
//                 to={item.view === "dashboard" ? "/my-admin/dashboard" : item.view === "candidates" ? "/my-admin/candidates" : item.view === "questions" ? "/my-admin/questions" : item.view === "assessments" ? "/my-admin/assessments" : item.view === "results" ? "/my-admin/results" : item.view === "bulk-upload" ? "/my-admin/bulk-upload" : "/my-admin/dashboard"}
//                 className={`flex items-center rounded-lg p-3 ${item.isActive
//                   ? 'bg-primary-700 text-white'
//                   : 'text-white/80 hover:bg-primary-700 hover:text-white'
//                   } ${collapsed ? 'justify-center' : ''}`}
//                 onClick={() => {
//                   if (item.view) {
//                     onViewChange(item.view);
//                   }
//                   if (item.onClick) {
//                     item.onClick();
//                   }
//                 }}
//               >
//                 <Icon icon={item.icon} width={20} />
//                 {!collapsed && <span className="ml-3">{item.label}</span>}
//               </Link>
//             </li>
//           ))}
//         </ul>
//       </nav>

//       <div className="absolute bottom-20 w-full px-3">
//         <Divider className="my-4 bg-white/20" />
//         <ul className="space-y-2">
//           {accountItems.map((item, index) => (
//             <li key={index}>
//               <a
//                 href="#"
//                 className={`flex items-center rounded-lg p-3 ${item.isActive
//                     ? 'bg-primary-700 text-white'
//                     : 'text-white/80 hover:bg-primary-700 hover:text-white'
//                   } ${collapsed ? 'justify-center' : ''}`}
//                 onClick={() => {
//                   if (item.label === "Profile") {
//                     window.open("https://assessment.zecdata.com/django-admin/");
//                   } else if (item.label === "Sign Out") {
//                     window.location.href = "/login"; // redirect to login page
//                   } else {
//                     if (item.view) onViewChange(item.view);
//                     if (item.onClick) item.onClick();
//                   }
//                 }}
//               >
//                 <Icon icon={item.icon} width={20} />
//                 {!collapsed && <span className="ml-3">{item.label}</span>}
//               </a>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </aside>
//   );
// };