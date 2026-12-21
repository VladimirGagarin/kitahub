"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutDashboard, ShoppingCart, Settings, LogOut, Menu, X, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSession, signOut } from "next-auth/react";
import KitAHub from "@/components/ui/KitAHub";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/buy", label: "Dashboard", icon: LayoutDashboard },
  { href: "/algorithms", label: "Algorithms", icon: ShoppingCart },
];

const BOTTOM_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/buy", label: "Dashboard", icon: LayoutDashboard },
  { href: "/algorithms", label: "Browse", icon: ShoppingCart },
  { href: "/buy/settings", label: "Settings", icon: Settings },
];

function getInitials(name) {
  if (!name) return "?";
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const user = session?.user;
  const isAdmin = Boolean(user?.isAdmin);
  const navItems = isAdmin
    ? [...NAV_ITEMS, { href: "/buy/admin", label: "Requests", icon: ShieldCheck }]
    : NAV_ITEMS;
  const bottomItems = isAdmin
    ? [...BOTTOM_ITEMS.slice(0, -1), { href: "/buy/admin", label: "Requests", icon: ShieldCheck }, BOTTOM_ITEMS[BOTTOM_ITEMS.length - 1]]
    : BOTTOM_ITEMS;
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 z-40">
        <div className="p-5 border-b border-gray-200 dark:border-gray-800">
          <Link href="/" className="flex items-center gap-1 font-mono font-black text-xl text-gray-900 dark:text-white">
            <KitAHub size="lg" />
          </Link>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? "bg-kitahub-navy/10 dark:bg-kitahub-gold/10 text-kitahub-navy dark:text-kitahub-gold"
                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-gray-200 dark:border-gray-800">
          {user ? (
            <div className="space-y-1">
              <div className="flex items-center gap-3 px-3 py-2.5">
                {user.image ? (
                  <img src={user.image} alt={user.name} className="w-8 h-8 rounded-full" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-kitahub-navy dark:bg-kitahub-gold flex items-center justify-center text-white dark:text-gray-900 text-xs font-bold">
                    {getInitials(user.name)}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{user.name}</p>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                </div>
              </div>
              <div className="px-3 py-1.5">
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-kitahub-gold/10 text-kitahub-gold">{user.plan || "Free"}</span>
              </div>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          ) : (
            <p className="text-xs text-gray-400 dark:text-gray-600 text-center px-3">Not signed in</p>
          )}
        </div>
      </aside>

      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-1 font-mono font-black text-lg text-gray-900 dark:text-white">
          <KitAHub />
        </Link>
        <div className="flex items-center gap-2">
          {user && (
            <div className="w-7 h-7 rounded-full bg-kitahub-navy dark:bg-kitahub-gold flex items-center justify-center text-white dark:text-gray-900 text-[10px] font-bold">
              {getInitials(user.name)}
            </div>
          )}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden fixed top-14 left-0 right-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-4 shadow-xl"
          >
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-colors ${
                    active ? "bg-kitahub-navy/10 dark:bg-kitahub-gold/10 text-kitahub-navy dark:text-kitahub-gold" : "text-gray-600 dark:text-gray-400"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
            {user && (
              <button
                onClick={() => { signOut({ callbackUrl: "/" }); setMobileOpen(false); }}
                className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 mt-1"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 lg:ml-64 pb-20 lg:pb-0">
        <div className="lg:hidden h-14" />
        <div className="p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </main>

      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-around py-2">
          {bottomItems.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-colors ${
                  active ? "text-kitahub-navy dark:text-kitahub-gold" : "text-gray-400 dark:text-gray-600"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
