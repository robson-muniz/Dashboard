"use client";

import {
  BarChart3,
  ChevronLeft,
  LayoutDashboard,
  Settings,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { useMediaQuery } from "@/hooks/useMediaQuery";
import { APP_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/store/ui.store";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/users", label: "Users", icon: Users },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen, toggleSidebar } = useUIStore();
  const isMobile = useMediaQuery("(max-width: 1024px)");

  useEffect(() => {
    if (isMobile) setSidebarOpen(false);
    else setSidebarOpen(true);
  }, [isMobile, setSidebarOpen]);

  return (
    <>
      {/* Mobile overlay */}
      {isMobile && sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-40 flex h-full flex-col border-r border-slate-800 bg-slate-950 transition-all duration-300 ease-in-out",
          sidebarOpen ? "w-60" : "w-16",
          isMobile && !sidebarOpen && "w-60 -translate-x-full",
          isMobile && sidebarOpen && "w-60 translate-x-0",
        )}
      >
        {/* Logo */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-800 px-4">
          <Link href="/" className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/25">
              <Zap className="h-4 w-4 text-white" />
            </div>
            {sidebarOpen && (
              <span className="truncate text-sm font-bold tracking-tight text-white">
                {APP_NAME}
              </span>
            )}
          </Link>
          {!isMobile && (
            <button
              onClick={toggleSidebar}
              className="ml-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
              aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
            >
              <ChevronLeft
                className={cn(
                  "h-4 w-4 transition-transform duration-300",
                  !sidebarOpen && "rotate-180",
                )}
              />
            </button>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-2 py-4">
          <ul className="space-y-1">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const isActive =
                href === "/" ? pathname === "/" : pathname.startsWith(href);

              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => isMobile && setSidebarOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-all duration-150",
                      isActive
                        ? "bg-indigo-600/15 text-indigo-400 shadow-sm"
                        : "text-slate-400 hover:bg-slate-800/80 hover:text-white",
                      !sidebarOpen && "justify-center px-2",
                    )}
                    title={!sidebarOpen ? label : undefined}
                  >
                    <Icon
                      className={cn(
                        "h-4.5 w-4.5 shrink-0 transition-colors",
                        isActive ? "text-indigo-400" : "",
                      )}
                      size={18}
                    />
                    {sidebarOpen && <span className="truncate">{label}</span>}
                    {sidebarOpen && isActive && (
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-indigo-400" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="shrink-0 border-t border-slate-800 p-3">
          {sidebarOpen ? (
            <div className="rounded-lg bg-slate-900 px-3 py-2.5">
              <p className="text-xs text-slate-500">Version 1.0.0-beta</p>
              <p className="mt-0.5 text-xs font-medium text-indigo-400">
                All systems operational
              </p>
            </div>
          ) : (
            <div className="flex justify-center">
              <div
                className="h-2 w-2 animate-pulse rounded-full bg-emerald-400"
                title="All systems operational"
              />
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
