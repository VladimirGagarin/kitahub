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
  const prevPath = useRef(pathname);

  useEffect(() => {
    const pathChanged = pathname !== prevPath.current;
    prevPath.current = pathname;

    if (!pathChanged) return;

    setLoading(true);
    setProgress(0);

    let p = 0;
    intervalRef.current = setInterval(() => {
      p += Math.random() * 25 + 10;
      if (p >= 90) {
        p = 90;
        clearInterval(intervalRef.current);
      }
      setProgress(p);
    }, 120);

    timerRef.current = setTimeout(() => {
      clearInterval(intervalRef.current);
      setProgress(100);
      setTimeout(() => {
        setLoading(false);
        setProgress(0);
      }, 350);
    }, 800);

    return () => {
      clearTimeout(timerRef.current);
      clearInterval(intervalRef.current);
    };
  }, [pathname, searchParams]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed top-0 left-0 right-0 z-[60] h-[3px]"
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
