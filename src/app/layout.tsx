import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KiloCode - AI-Powered Development Workspace",
  description: "Transform your ideas into production-ready code in minutes, not weeks. AI-powered workspace for modern developers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
