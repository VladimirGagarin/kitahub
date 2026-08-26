"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Sparkles, Shield, ShoppingCart } from "lucide-react";
import { generatedAlgorithms } from "@/data/algorithms/generated";
import SkipConfirm from "@/components/ui/SkipConfirm";

const PROCEDURES = ["greeting", "latest", "privacy", "buy"];

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 300 : -300, opacity: 0, scale: 0.95 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir) => ({ x: dir > 0 ? -300 : 300, opacity: 0, scale: 0.95 }),
};

function GreetingProcedure() {
  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
        className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-kitahub-gold to-amber-400 flex items-center justify-center shadow-xl shadow-kitahub-gold/30"
      >
        <span className="text-4xl font-black text-white font-mono">
          K<span className="text-kitahub-navy">A</span>
        </span>
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mb-3"
      >
        Welcome to{" "}
        <span className="bg-gradient-to-r from-kitahub-gold via-amber-400 to-kitahub-blue bg-clip-text text-transparent">
          KitAHub
        </span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="text-gray-600 dark:text-gray-400 text-lg max-w-md mx-auto"
      >
        Explore algorithms with interactive visualizations, multi-language code,
        and hands-on puzzles.
      </motion.p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="flex items-center justify-center gap-6 mt-8 text-sm text-gray-500 dark:text-gray-500"
      >
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-400" />
          22 Algorithms
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-blue-400" />
          5 Languages
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-purple-400" />
          88 Puzzles
        </span>
      </motion.div>
    </div>
  );
}

function LatestProcedure({ algorithm }) {
  const pseudocode = algorithm?.code?.pseudocode || "";
  const lines = pseudocode.split("\n").slice(0, 8);

  return (
    <div className="text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 bg-kitahub-purple/10 text-kitahub-purple rounded-full text-sm font-semibold mb-5"
      >
        <Sparkles className="w-4 h-4" />
        Latest Generated
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white mb-2"
      >
        {algorithm?.name}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="text-gray-600 dark:text-gray-400 text-sm max-w-lg mx-auto mb-6"
      >
        {algorithm?.description}
      </motion.p>
      {pseudocode && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gray-900 rounded-xl p-4 max-w-md mx-auto text-left shadow-2xl"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
            <span className="ml-2 text-[10px] text-gray-500 font-mono">pseudocode</span>
          </div>
          <div className="space-y-1">
            {lines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.08 }}
                className="flex gap-3 text-xs font-mono"
              >
                <span className="text-gray-600 w-4 text-right select-none">{i + 1}</span>
                <span className="text-gray-300">
                  {line.split(/(\b(?:PROCEDURE|FUNCTION|IF|ELSE|THEN|WHILE|FOR|RETURN|END)\b)/g).map((part, j) =>
                    /^(PROCEDURE|FUNCTION|IF|ELSE|THEN|WHILE|FOR|RETURN|END)$/.test(part) ? (
                      <span key={j} className="text-red-400 font-bold">{part}</span>
                    ) : (
                      <span key={j}>{part}</span>
                    )
                  )}
                </span>
              </motion.div>
            ))}
            {pseudocode.split("\n").length > 8 && (
              <div className="text-gray-600 text-xs font-mono pl-7">...</div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}

function PrivacyProcedure() {
  return (
    <div className="text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15 }}
        className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-green-500/10 flex items-center justify-center"
      >
        <Shield className="w-8 h-8 text-green-500" />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white mb-3"
      >
        Your Privacy Matters
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="text-gray-600 dark:text-gray-400 text-sm max-w-md mx-auto mb-6"
      >
        We respect your data. No tracking, no ads, no nonsense. Just algorithms
        and learning.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-lg mx-auto text-left"
      >
        {[
          { icon: "🔒", title: "No Tracking", desc: "We don't collect personal data" },
          { icon: "🎯", title: "No Ads", desc: "Clean, distraction-free experience" },
          { icon: "⚡", title: "Fast & Free", desc: "Open-source algorithms for all" },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 + i * 0.1 }}
            className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700"
          >
            <span className="text-xl">{item.icon}</span>
            <h4 className="text-xs font-bold text-gray-900 dark:text-white mt-1">{item.title}</h4>
            <p className="text-[11px] text-gray-500 dark:text-gray-500 mt-0.5">{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function BuyProcedure() {
  return (
    <div className="text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15 }}
        className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-kitahub-gold/10 flex items-center justify-center"
      >
        <ShoppingCart className="w-8 h-8 text-kitahub-gold" />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white mb-3"
      >
        Go Premium
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="text-gray-600 dark:text-gray-400 text-sm max-w-md mx-auto mb-6"
      >
        Get production-ready code in 5 languages with test cases,
        documentation, and benchmarks for every algorithm.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-br from-kitahub-navy to-purple-700 rounded-2xl p-6 max-w-sm mx-auto text-white shadow-2xl"
      >
        <h3 className="font-bold text-lg mb-2">Algorithm Pack</h3>
        <div className="text-3xl font-black mb-3">
          $29
          <span className="text-sm font-normal text-white/60 ml-1">one-time</span>
        </div>
        <ul className="text-sm text-white/70 space-y-1.5 text-left mb-5">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-kitahub-gold" />
            All 22 algorithms
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-kitahub-gold" />
            5 language implementations
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-kitahub-gold" />
            Test suites & benchmarks
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-kitahub-gold" />
            Lifetime updates
          </li>
        </ul>
        <a
          href="/buy"
          className="block w-full text-center py-2.5 bg-white text-kitahub-navy rounded-xl font-bold hover:bg-gray-50 transition-colors"
        >
          Buy Now
        </a>
      </motion.div>
    </div>
  );
}

export default function WelcomeOverlay() {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [showConfirm, setShowConfirm] = useState(false);

  const latestAlgo = useMemo(() => {
    return [...generatedAlgorithms].sort(
      (a, b) => new Date(b.generationDate) - new Date(a.generationDate)
    )[0];
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("UserIntro");
    if (stored === "Denied") return;
    setVisible(true);
  }, []);

  const goNext = () => {
    if (step < PROCEDURES.length - 1) {
      setDirection(1);
      setStep(step + 1);
    }
  };

  const goPrev = () => {
    if (step > 0) {
      setDirection(-1);
      setStep(step - 1);
    }
  };

  const handleClose = () => {
    setVisible(false);
    localStorage.setItem("UserIntro", "Accepted");
  };

  const handleSkip = () => {
    setShowConfirm(true);
  };

  const handleSkipConfirm = () => {
    localStorage.setItem("UserIntro", "Denied");
    setShowConfirm(false);
    setVisible(false);
  };

  const handleSkipCancel = () => {
    setShowConfirm(false);
  };

  const isLast = step === PROCEDURES.length - 1;

  const procedureContent = {
    greeting: <GreetingProcedure />,
    latest: <LatestProcedure algorithm={latestAlgo} />,
    privacy: <PrivacyProcedure />,
    buy: <BuyProcedure />,
  };

  const procedureLabels = {
    greeting: "Welcome",
    latest: "Latest Algorithm",
    privacy: "Privacy & Policy",
    buy: "Buy Algorithm",
  };

  if (!visible) return null;

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[80] bg-white dark:bg-gray-950 flex flex-col"
      >
        <div className="absolute top-4 left-4 sm:top-6 sm:left-8">
          <span className="text-lg font-black text-gray-900 dark:text-white font-mono">
            Kit<span className="text-kitahub-gold">A</span>Hub
          </span>
        </div>

        <div className="absolute top-4 right-4 sm:top-6 sm:right-8">
          <span className="text-[11px] font-semibold text-gray-400 dark:text-gray-600">
            {step + 1} / {PROCEDURES.length}
          </span>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 overflow-hidden">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={step}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-full max-w-2xl"
            >
              <div className="mb-3 text-center">
                <span className="text-[11px] font-bold tracking-widest uppercase text-kitahub-gold dark:text-kitahub-gold">
                  {procedureLabels[PROCEDURES[step]]}
                </span>
              </div>
              {procedureContent[PROCEDURES[step]]}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="p-6 flex items-center justify-end gap-3">
          {step > 0 && (
            <button
              onClick={goPrev}
              className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
          )}
          <button
            onClick={handleSkip}
            className="px-4 py-2 text-sm font-semibold text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
          >
            Skip
          </button>
          {isLast ? (
            <button
              onClick={handleClose}
              className="flex items-center gap-1.5 px-5 py-2.5 text-sm font-bold bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900 rounded-lg hover:opacity-90 transition-opacity shadow-lg"
            >
              <X className="w-4 h-4" />
              Close
            </button>
          ) : (
            <button
              onClick={goNext}
              className="flex items-center gap-1.5 px-5 py-2.5 text-sm font-bold bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900 rounded-lg hover:opacity-90 transition-opacity shadow-lg"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </motion.div>

      <SkipConfirm
        open={showConfirm}
        onYes={handleSkipConfirm}
        onNo={handleSkipCancel}
      />
    </>
  );
}
