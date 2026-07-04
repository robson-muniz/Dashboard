import { AlertCircle } from "lucide-react";
import Link from "next/link";
import React from "react";

import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 p-6 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-indigo-400">
        <AlertCircle className="h-8 w-8" />
      </div>
      <h1 className="text-2xl font-bold tracking-tight text-white">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-sm text-sm text-slate-400">
        The page you are looking for doesn&apos;t exist or has been relocated to
        another route.
      </p>
      <div className="mt-8">
        <Link href="/">
          <Button variant="primary">Return Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}
