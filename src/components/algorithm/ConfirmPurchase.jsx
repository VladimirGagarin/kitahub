"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingCart, CheckCircle, Loader } from "lucide-react";
import KitAHub from "@/components/ui/KitAHub";
import { resolvePurchase } from "@/app/actions";

export default function ConfirmPurchase({ open, onClose, algorithm, onPurchased, onConfirm }) {
  const [status, setStatus] = useState("idle"); // idle | loading | done | error

  const handleConfirm = async () => {
    if (!algorithm) return;
    if (onConfirm) {
      onConfirm();
      return;
    }
    setStatus("loading");
    try {
      const result = await resolvePurchase({
        slug: algorithm.slug,
        name: algorithm.name,
        price: algorithm.price ?? 0,
        source: algorithm.source || "known",
      });
      if (result.ok) {
        setStatus("done");
        onPurchased?.(result.purchased);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const handleClose = () => {
    setStatus("idle");
    onClose();
  };

  const isGenerated = algorithm?.source === "generated";

  return (
    <AnimatePresence>
      {open && algorithm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-gray-200 dark:border-gray-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <KitAHub />
                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  {isGenerated ? "Generated Algorithm" : "Known Algorithm"}
                </span>
              </div>
              <button onClick={handleClose} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              {algorithm.name}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-5 line-clamp-2">
              {algorithm.description}
            </p>

            {status === "done" ? (
              <div className="text-center py-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center"
                >
                  <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                </motion.div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Purchased!</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
                  <strong>{algorithm.name}</strong> is now unlocked in your dashboard.
                </p>
                <button
                  onClick={handleClose}
                  className="px-6 py-2.5 text-sm font-semibold bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900 rounded-full hover:opacity-90 transition-opacity"
                >
                  Done
                </button>
              </div>
            ) : (
              <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-700 mb-5">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Price</p>
                    <p className="text-3xl font-black text-gray-900 dark:text-white">
                      ${algorithm.price}
                    </p>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      isGenerated
                        ? "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"
                        : "bg-kitahub-gold/10 text-kitahub-gold"
                    }`}
                  >
                    {isGenerated ? "AI-GENERATED" : "CUSTOMIZED"}
                  </span>
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-600 mt-3">
                  {isGenerated
                    ? "Production-ready implementation tailored to your data."
                    : "You know this algorithm — we modify and customize it for your needs."}
                </p>
              </div>
            )}

            {status !== "done" && (
              <div className="flex gap-3">
                <button
                  onClick={handleClose}
                  disabled={status === "loading"}
                  className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirm}
                  disabled={status === "loading"}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {status === "loading" ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4" />
                      Confirm Purchase — ${algorithm.price}
                    </>
                  )}
                </button>
              </div>
            )}

            {status === "error" && (
              <p className="text-xs text-red-500 text-center mt-3">
                Something went wrong. Please try again.
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
