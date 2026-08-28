"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Code, ChevronDown, Sparkles } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import KitAHub from "@/components/ui/KitAHub";

const navLinks = [
  { href: "/", label: "Home" },
  {
    label: "Algorithms",
    children: [
      { href: "/algorithms", label: "All Algorithms" },
      { href: "/algorithms/known", label: "Known Algorithms" },
      { href: "/algorithms/generated", label: "Generated Algorithms", icon: Sparkles },
    ],
  },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const isBuyPage = pathname === "/buy" || pathname.startsWith("/buy/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl shadow-lg shadow-black/5 border-b border-gray-200/50 dark:border-gray-800/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-kitahub-navy text-white shadow-lg shadow-kitahub-navy/25 group-hover:shadow-kitahub-navy/40 transition-shadow">
              <Code className="w-5 h-5" />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent" />
            </div>
            <span
              className={`font-mono text-xl font-bold tracking-tight transition-colors duration-300 ${
                scrolled ? "text-kitahub-navy dark:text-white" : "text-white"
              }`}
            >
              <KitAHub />
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(link.label)}
                  onMouseLeave={() => setDropdownOpen(null)}
                >
                  <button
                    className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      scrolled
                        ? "text-gray-600 dark:text-gray-300 hover:text-kitahub-navy dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        dropdownOpen === link.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {dropdownOpen === link.label && (
                    <div className="absolute top-full left-0 mt-1 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-xl shadow-black/10 border border-gray-100 dark:border-gray-700 py-2 overflow-hidden">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-kitahub-navy dark:hover:text-white transition-colors"
                        >
                          {child.icon && (
                            <child.icon className="w-4 h-4 text-kitahub-purple" />
                          )}
                          {!child.icon && <div className="w-4" />}
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    scrolled
                      ? "text-gray-600 dark:text-gray-300 hover:text-kitahub-navy dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <ThemeToggle scrolled={scrolled} />
            <Link
              href={isBuyPage ? "/" : "/buy"}
              className={`px-5 py-2.5 text-sm font-semibold rounded-full transition-all duration-300 ${
                scrolled
                  ? "bg-kitahub-navy dark:bg-kitahub-gold text-white hover:bg-kitahub-navy-light dark:hover:bg-kitahub-gold-light shadow-lg shadow-kitahub-navy/20 hover:shadow-kitahub-navy/30"
                  : "bg-white text-kitahub-navy hover:bg-white/90 shadow-lg shadow-black/10"
              }`}
            >
              {isBuyPage ? "Go Home" : "Buy Algorithm"}
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle scrolled={scrolled} />
            <button
              className={`p-2 rounded-lg transition-colors ${
                scrolled
                  ? "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                  : "text-white hover:bg-white/10"
              }`}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 shadow-xl">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label}>
                  <p className="px-4 pt-3 pb-1 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                    {link.label}
                  </p>
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-kitahub-navy dark:hover:text-white rounded-lg transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.icon && <child.icon className="w-4 h-4 text-kitahub-purple" />}
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-4 py-2.5 text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-kitahub-navy dark:hover:text-white rounded-lg transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              )
            )}
            <div className="pt-3">
              <Link
                href={isBuyPage ? "/" : "/buy"}
                className="block text-center px-5 py-3 bg-kitahub-navy text-white text-sm font-semibold rounded-full"
                onClick={() => setMobileOpen(false)}
              >
                {isBuyPage ? "Go Home" : "Buy Algorithm"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
