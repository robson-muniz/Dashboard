import "./globals.css";

import type { Metadata } from "next";

import { Providers } from "./providers";

export const metadata: Metadata = {
  title: {
    default: "NexusAdmin — SaaS Operations Dashboard",
    template: "%s | NexusAdmin",
  },
  description:
    "A production-grade admin dashboard for managing users, analytics, and settings in modern SaaS applications.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-950 font-sans text-white antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
