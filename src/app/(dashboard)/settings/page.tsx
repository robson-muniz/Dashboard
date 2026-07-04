"use client";

import { Bell, LogOut, Moon, ShieldAlert, Sun, User } from "lucide-react";
import React, { useState } from "react";
import { toast } from "sonner";

import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { DEPARTMENTS, LOCATIONS } from "@/lib/constants";
import { useAuthStore } from "@/store/auth.store";
import { useUIStore } from "@/store/ui.store";

export default function SettingsPage() {
  const { user, logout } = useAuthStore();
  const { theme, setTheme } = useUIStore();

  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [dept, setDept] = useState("Engineering");
  const [loc, setLoc] = useState("Remote");

  const [emailNotif, setEmailNotif] = useState(true);
  const [sysAlert, setSysAlert] = useState(true);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Profile saved successfully");
  };

  const handlePrefSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Notification preferences saved");
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Settings"
        description="Configure your administrative profile, dashboard preferences, and local systems."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Profile Card & Local Store configuration */}
        <div className="space-y-6 lg:col-span-2">
          {/* Profile Form */}
          <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
              <User className="h-4.5 w-4.5 text-indigo-400" />
              Administrative Profile
            </h2>
            <form onSubmit={handleProfileSave} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <Input
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Select
                  label="Department"
                  options={DEPARTMENTS.map((d) => ({ value: d, label: d }))}
                  value={dept}
                  onChange={(e) => setDept(e.target.value)}
                />
                <Select
                  label="Location"
                  options={LOCATIONS.map((l) => ({ value: l, label: l }))}
                  value={loc}
                  onChange={(e) => setLoc(e.target.value)}
                />
              </div>

              <div className="flex justify-end pt-2">
                <Button type="submit" variant="primary">
                  Save Settings
                </Button>
              </div>
            </form>
          </div>

          {/* Preferences and Notifications */}
          <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
              <Bell className="h-4.5 w-4.5 text-indigo-400" />
              Email & Alerts Configurations
            </h2>
            <form onSubmit={handlePrefSave} className="space-y-4">
              <div className="space-y-3">
                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={emailNotif}
                    onChange={(e) => setEmailNotif(e.target.checked)}
                    className="rounded border-slate-700 bg-slate-800 text-indigo-600 focus:ring-indigo-500/20"
                  />
                  <div>
                    <p className="text-sm font-medium text-slate-300">
                      Weekly Performance Digest
                    </p>
                    <p className="text-xs text-slate-500">
                      Receive operational reports every Monday morning.
                    </p>
                  </div>
                </label>

                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={sysAlert}
                    onChange={(e) => setSysAlert(e.target.checked)}
                    className="rounded border-slate-700 bg-slate-800 text-indigo-600 focus:ring-indigo-500/20"
                  />
                  <div>
                    <p className="text-sm font-medium text-slate-300">
                      Critical Security Alerts
                    </p>
                    <p className="text-xs text-slate-500">
                      Get notified immediately on unauthorized token access
                      attempts.
                    </p>
                  </div>
                </label>
              </div>
              <div className="flex justify-end pt-2">
                <Button type="submit" variant="primary">
                  Save Preferences
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* System Details & Shell Customization */}
        <div className="space-y-6">
          {/* General Theme settings */}
          <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
            <h2 className="text-sm font-semibold text-white">
              Visual Customization
            </h2>
            <p className="text-xs text-slate-500">
              Adjust the visual parameters of your administration panel.
            </p>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  setTheme("light");
                  toast.success("Theme changed to Light");
                }}
                className={`flex items-center justify-between rounded-lg border px-4 py-2.5 text-sm transition-all ${
                  theme === "light"
                    ? "border-indigo-500 bg-indigo-500/10 text-indigo-400"
                    : "border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-800/40"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Sun className="h-4 w-4" /> Light Mode
                </span>
                {theme === "light" && <Badge variant="success">Active</Badge>}
              </button>
              <button
                onClick={() => {
                  setTheme("dark");
                  toast.success("Theme changed to Dark");
                }}
                className={`flex items-center justify-between rounded-lg border px-4 py-2.5 text-sm transition-all ${
                  theme === "dark"
                    ? "border-indigo-500 bg-indigo-500/10 text-indigo-400"
                    : "border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-800/40"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Moon className="h-4 w-4" /> Dark Mode
                </span>
                {theme === "dark" && <Badge variant="success">Active</Badge>}
              </button>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="space-y-4 rounded-xl border border-red-500/20 bg-red-500/5 p-6">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-red-400">
              <ShieldAlert className="h-4.5 w-4.5 text-red-400" />
              Danger Zone
            </h2>
            <p className="text-xs text-slate-500">
              Terminate current workspace session tokens and log out of the
              console.
            </p>
            <Button
              variant="danger"
              className="w-full justify-start text-left"
              onClick={() => {
                logout();
                toast.info("Logged out successfully");
              }}
              leftIcon={<LogOut className="h-4 w-4" />}
            >
              Log Out Session
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
