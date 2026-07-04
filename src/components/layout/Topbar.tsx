"use client";

import { Bell, Menu, Search } from "lucide-react";

import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { useAuthStore } from "@/store/auth.store";
import { useUIStore } from "@/store/ui.store";

export function Topbar() {
  const { toggleSidebar } = useUIStore();
  const { user } = useAuthStore();

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-800 bg-slate-950/80 px-4 backdrop-blur-sm">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-white lg:hidden"
          aria-label="Toggle sidebar"
        >
          <Menu className="h-4 w-4" />
        </button>

        {/* Search */}
        <div className="hidden items-center gap-2 rounded-lg border border-slate-700/50 bg-slate-800/50 px-3 py-1.5 sm:flex">
          <Search className="h-3.5 w-3.5 text-slate-500" />
          <input
            type="text"
            placeholder="Search..."
            className="w-40 bg-transparent text-sm text-slate-300 transition-all duration-200 placeholder:text-slate-500 focus:w-56 focus:outline-none"
          />
          <kbd className="hidden rounded border border-slate-600 px-1.5 text-[10px] text-slate-500 sm:inline">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Notification bell */}
        <div className="relative">
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell className="h-4 w-4" />
          </Button>
          <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
          </span>
        </div>

        {/* Divider */}
        <div className="h-6 w-px bg-slate-700" />

        {/* User */}
        {user && (
          <div className="flex items-center gap-2.5">
            <Avatar name={user.name} size="sm" />
            <div className="hidden flex-col sm:flex">
              <span className="text-xs font-medium text-white">
                {user.name}
              </span>
              <span className="text-[10px] text-slate-400 capitalize">
                {user.role}
              </span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
