import React from "react";
import { Avatar, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";

export const TopBar: React.FC = () => {

  const navigate=useNavigate();
  
  const handleSignOut=()=>{
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userRole");
    localStorage.removeItem("adminName");
    localStorage.removeItem("adminEmail");
    navigate("/login"); 
  }
  return (
    <header
      className="w-full fixed top-0 left-0 z-50 flex items-center justify-between h-16 px-8 
      bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 text-white shadow-md"
    >
      <div className="flex items-center gap-4">
        {/* Logo */}
        <img
          src="https://zecdata.com/assets/zecdatalogo.webp"
          alt="Zecdata Logo"
          className="h-10 w-auto object-contain"
        />
          <span className="text-xl opacity-80 -mt-0.5">Assessment Platform</span>

        {/* Title */}
        <div className="flex flex-col">
        </div>
      </div>

     <div className="flex items-center gap-4">
        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <div className="flex cursor-pointer items-center gap-2">
              <Avatar
                src="https://img.heroui.chat/image/avatar?w=200&h=200&u=1"
                size="sm"
                className="cursor-pointer"
              />
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium leading-none">Admin</p>
                <p className="text-xs text-slate-500">admin@example.com</p>
              </div>
              <Icon icon="lucide:chevron-down" width={16} className="text-slate-400" />
            </div>
          </DropdownTrigger>

          <DropdownMenu aria-label="User actions">
            <DropdownItem
              key="logout"
              startContent={<Icon icon="lucide:log-out" />}
              className="text-danger"
              onPress={handleSignOut}
            >
              Sign Out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </div>
    </header>
  );
};

// import React from "react";
// import { Avatar, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";
// import { Icon } from "@iconify/react";

// export const TopBar: React.FC = () => {
//   return (
//     <header className="w-full fixed top-0 left-0 z-50 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6 shadow-sm">
//       {/* Left Section */}
//       <div className="flex items-center">
//         <div className="relative w-64">
//           <Icon
//             icon="lucide:search"
//             className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//           />
//           <input
//             type="text"
//             placeholder="Search..."
//             className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
//           />
//         </div>
//       </div>

//       {/* Right Section */}
//       <div className="flex items-center gap-4">
//         <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
//           <Icon icon="lucide:bell" width={20} />
//         </button>
//         <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
//           <Icon icon="lucide:settings" width={20} />
//         </button>

//         <Dropdown placement="bottom-end">
//           <DropdownTrigger>
//             <div className="flex cursor-pointer items-center gap-2">
//               <Avatar
//                 src="https://img.heroui.chat/image/avatar?w=200&h=200&u=1"
//                 size="sm"
//                 className="cursor-pointer"
//               />
//               <div className="hidden md:block text-left">
//                 <p className="text-sm font-medium leading-none">Admin User</p>
//                 <p className="text-xs text-slate-500">admin@example.com</p>
//               </div>
//               <Icon icon="lucide:chevron-down" width={16} className="text-slate-400" />
//             </div>
//           </DropdownTrigger>

//           <DropdownMenu aria-label="User actions">
//             <DropdownItem key="profile" startContent={<Icon icon="lucide:user" />}>
//               Profile
//             </DropdownItem>
//             <DropdownItem key="settings" startContent={<Icon icon="lucide:settings" />}>
//               Settings
//             </DropdownItem>
//             <DropdownItem key="help" startContent={<Icon icon="lucide:help-circle" />}>
//               Help & Support
//             </DropdownItem>
//             <DropdownItem
//               key="logout"
//               startContent={<Icon icon="lucide:log-out" />}
//               className="text-danger"
//             >
//               Sign Out
//             </DropdownItem>
//           </DropdownMenu>
//         </Dropdown>
//       </div>
//     </header>
//   );
// };
