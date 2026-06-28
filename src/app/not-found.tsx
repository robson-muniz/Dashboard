import React from "react";
import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 p-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 border border-slate-800 text-indigo-400 mb-6">
        <AlertCircle className="h-8 w-8" />
      </div>
      <h1 className="text-2xl font-bold text-white tracking-tight">Page Not Found</h1>
      <p className="mt-2 max-w-sm text-sm text-slate-400">
        The page you are looking for doesn't exist or has been relocated to another route.
      </p>
      <div className="mt-8">
        <Link href="/">
          <Button variant="primary">Return Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}
