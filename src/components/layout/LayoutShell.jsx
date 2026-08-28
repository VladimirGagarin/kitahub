"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function LayoutShell({ children }) {
  const pathname = usePathname();
  const isDashboard = pathname === "/buy" || pathname.startsWith("/buy/");

  if (isDashboard) return children;

  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
