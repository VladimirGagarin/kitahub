"use client";

import { useEffect, useState, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef(null);
  const intervalRef = useRef(null);
  const completeRef = useRef(null);
  const prevUrl = useRef("");

  const start = () => {
    clearInterval(intervalRef.current);
    clearTimeout(timerRef.current);
    clearTimeout(completeRef.current);
    setLoading(true);
    setProgress(12);
    let p = 12;
    intervalRef.current = setInterval(() => {
      p += Math.random() * 12 + 6;
      if (p >= 90) {
        p = 90;
        clearInterval(intervalRef.current);
      }
      setProgress(p);
    }, 180);
  };

  const complete = () => {
    clearInterval(intervalRef.current);
    clearTimeout(timerRef.current);
    setProgress(100);
    completeRef.current = setTimeout(() => {
      setLoading(false);
      setProgress(0);
    }, 300);
  };

  useEffect(() => {
    const url = pathname + "?" + searchParams.toString();
    if (prevUrl.current && prevUrl.current !== url) {
      complete();
    }
    prevUrl.current = url;
  }, [pathname, searchParams]);

  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      if (a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      try {
        const url = new URL(href, window.location.href);
        if (url.origin !== window.location.origin) return;
        const next = url.pathname + "?" + url.searchParams.toString();
        const curr = window.location.pathname + "?" + window.location.searchParams.toString();
        if (next === curr) return;
        start();
        // safety complete in case navigation is cancelled/client-only
        timerRef.current = setTimeout(complete, 8000);
      } catch {}
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      clearInterval(intervalRef.current);
      clearTimeout(timerRef.current);
      clearTimeout(completeRef.current);
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed top-0 left-0 right-0 z-[70] h-[3px]"
        >
          <div className="h-full w-full bg-gray-200/30 dark:bg-gray-800/30">
            <motion.div
              className="h-full rounded-r-full"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              style={{
                background: "linear-gradient(90deg, #EAB308, #3B82F6, #8B5CF6, #EC4899, #EAB308)",
                backgroundSize: "200% 100%",
                animation: "gradient-shift 1.5s linear infinite",
              }}
            />
          </div>
          <style>{`
            @keyframes gradient-shift {
              0% { background-position: 0% 50%; }
              100% { background-position: 200% 50%; }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
