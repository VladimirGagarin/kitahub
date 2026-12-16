"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Code, Lock } from "lucide-react";
import { useLanguage, LANGUAGES } from "@/lib/language-context";

export default function LanguageDropper({ variant = "default", isGenerated = false, onSelectPaid }) {
  const { language, setLanguage, mounted } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const current = LANGUAGES.find((l) => l.id === language) || LANGUAGES[0];

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  if (!mounted) return <div className="w-40 h-10" />;

  const isCompact = variant === "compact";
  const isHero = variant === "hero";

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`inline-flex items-center gap-2 rounded-full font-medium transition-all duration-300 ${
          isHero
            ? "px-5 py-2.5 glass text-white hover:bg-white/15 text-sm"
            : isCompact
            ? "px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 text-xs"
            : "px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 text-sm"
        }`}
      >
        <Code className={isCompact ? "w-3 h-3" : "w-4 h-4"} />
        <span>{current.label}</span>
        {isGenerated && current.id === "pseudocode" && (
          <span className="px-1.5 py-0.5 text-[9px] font-bold bg-green-500 text-white rounded-full leading-none">
            FREE
          </span>
        )}
        {isGenerated && current.id !== "pseudocode" && (
          <span className="px-1.5 py-0.5 text-[9px] font-bold bg-amber-500 text-white rounded-full leading-none">
            PAID
          </span>
        )}
        <ChevronDown
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""} ${
            isCompact ? "w-3 h-3" : "w-4 h-4"
          }`}
        />
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-xl shadow-xl shadow-black/10 border border-gray-100 dark:border-gray-700 py-1 z-50 overflow-hidden">
          {LANGUAGES.map((lang) => {
            const isFree = lang.id === "pseudocode";
            return (
              <button
                key={lang.id}
                onClick={() => {
                  if (lang.id === "pseudocode") {
                    setLanguage(lang.id);
                  } else {
                    onSelectPaid?.(lang.id);
                  }
                  setOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                  language === lang.id
                    ? "bg-kitahub-navy/10 dark:bg-kitahub-gold/10 text-kitahub-navy dark:text-kitahub-gold font-semibold"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                }`}
              >
                <span className="text-base">{lang.icon}</span>
                <span>{lang.label}</span>
                {isGenerated && (
                  <span
                    className={`ml-auto px-1.5 py-0.5 text-[9px] font-bold rounded-full leading-none ${
                      isFree
                        ? "bg-green-500 text-white"
                        : "bg-amber-500 text-white"
                    }`}
                  >
                    {isFree ? "FREE" : "PAID"}
                  </span>
                )}
                {!isGenerated && language === lang.id && (
                  <span className="ml-auto w-2 h-2 rounded-full bg-kitahub-navy dark:bg-kitahub-gold" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
