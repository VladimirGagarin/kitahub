"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { SiGoogle, SiApple } from "react-icons/si";
import { signIn } from "next-auth/react";
import KitAHub from "@/components/ui/KitAHub";

function MicrosoftIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <rect x="1" y="1" width="10" height="10" />
      <rect x="13" y="1" width="10" height="10" />
      <rect x="1" y="13" width="10" height="10" />
      <rect x="13" y="13" width="10" height="10" />
    </svg>
  );
}

const providers = [
  { id: "google", label: "Continue with Google", icon: SiGoogle, bg: "hover:bg-red-50 dark:hover:bg-red-950/30", border: "border-gray-200 dark:border-gray-700" },
  { id: "microsoft-entra-id", label: "Continue with Microsoft", icon: MicrosoftIcon, bg: "hover:bg-blue-50 dark:hover:bg-blue-950/30", border: "border-gray-200 dark:border-gray-700" },
  { id: "apple", label: "Continue with Apple", icon: SiApple, bg: "hover:bg-gray-100 dark:hover:bg-gray-800", border: "border-gray-200 dark:border-gray-700" },
  { id: "credentials", label: "Dev Login (Test)", icon: null, bg: "hover:bg-kitahub-gold/5 dark:hover:bg-kitahub-gold/5", border: "border-kitahub-gold/30 dark:border-kitahub-gold/30", isDev: true },
];

export default function AuthOverlay({ open, onClose }) {
  if (!open) return null;

  const handleSignIn = (providerId) => {
    if (providerId === "credentials") {
      signIn("credentials", {
        email: "dev@kitahub.dev",
        name: "Dev User",
        redirect: false,
      }).then(() => onClose());
      return;
    }
    signIn(providerId, { callbackUrl: "/buy" });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-sm w-full mx-4 shadow-2xl border border-gray-200 dark:border-gray-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Sign In</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">Access your algorithm dashboard</p>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <KitAHub />
            </div>

            <div className="space-y-3">
              {providers.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleSignIn(p.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border ${p.border} ${p.bg} transition-colors`}
                >
                  {p.icon ? (
                    <p.icon className="w-5 h-5" />
                  ) : (
                    <span className="w-5 h-5 flex items-center justify-center text-xs font-bold text-kitahub-gold">⚡</span>
                  )}
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{p.label}</span>
                  {p.isDev && (
                    <span className="ml-auto text-[9px] font-bold px-1.5 py-0.5 rounded bg-kitahub-gold/10 text-kitahub-gold">NO OAUTH</span>
                  )}
                </button>
              ))}
            </div>

            <p className="text-[10px] text-gray-400 dark:text-gray-600 text-center mt-6">
              By signing in you agree to our Terms of Service and Privacy Policy
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
