import React from "react";
import { Avatar, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";
import { Icon } from "@iconify/react";

export const TopBar: React.FC = () => {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
      <div className="flex items-center">
        <div className="relative">
          <Icon icon="lucide:search" className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="rounded-lg border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
          <Icon icon="lucide:bell" width={20} />
        </button>
        <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
          <Icon icon="lucide:settings" width={20} />
        </button>
        
        <Dropdown>
          <DropdownTrigger>
            <div className="flex cursor-pointer items-center gap-2">
              <Avatar 
                src="https://img.heroui.chat/image/avatar?w=200&h=200&u=1" 
                size="sm"
                className="cursor-pointer"
              />
              <div className="hidden md:block">
                <p className="text-sm font-medium">Admin User</p>
                <p className="text-xs text-slate-500">admin@example.com</p>
              </div>
              <Icon icon="lucide:chevron-down" width={16} className="text-slate-400" />
            </div>
          </DropdownTrigger>
          <DropdownMenu aria-label="User actions">
            <DropdownItem key="profile" startContent={<Icon icon="lucide:user" />}>
              Profile
            </DropdownItem>
            <DropdownItem key="settings" startContent={<Icon icon="lucide:settings" />}>
              Settings
            </DropdownItem>
            <DropdownItem key="help" startContent={<Icon icon="lucide:help-circle" />}>
              Help & Support
            </DropdownItem>
            <DropdownItem key="logout" startContent={<Icon icon="lucide:log-out" />} className="text-danger">
              Sign Out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </div>
    </header>
  );
};