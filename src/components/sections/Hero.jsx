"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles, Play } from "lucide-react";
import { useState, useEffect } from "react";
import LanguageDropper from "@/components/ui/LanguageDropper";
import { useLanguage } from "@/lib/language-context";

const heroCodeSnippets = {
  pseudocode: [
    "PROCEDURE BubbleSort(A)",
    "  n = LENGTH(A)",
    "  FOR i = 0 TO n - 2 DO",
    "    FOR j = 0 TO n - i - 2 DO",
    "      IF A[j] > A[j + 1] THEN",
    "        SWAP(A[j], A[j + 1])",
    "      END IF",
    "    END FOR",
    "  END FOR",
    "  RETURN A",
    "END PROCEDURE",
  ],
  javascript: [
    "function bubbleSort(arr) {",
    "  const n = arr.length;",
    "  for (let i = 0; i < n - 1; i++) {",
    "    for (let j = 0; j < n - i - 1; j++) {",
    "      if (arr[j] > arr[j + 1]) {",
    "        [arr[j], arr[j+1]] = [arr[j+1], arr[j]];",
    "      }",
    "    }",
    "  }",
    "  return arr;",
    "}",
  ],
  python: [
    "def bubble_sort(arr):",
    "    n = len(arr)",
    "    for i in range(n - 1):",
    "        for j in range(n - i - 1):",
    "            if arr[j] > arr[j + 1]:",
    "                arr[j], arr[j+1] = arr[j+1], arr[j]",
    "    return arr",
  ],
  cpp: [
    "void bubbleSort(vector<int>& arr) {",
    "    int n = arr.size();",
    "    for (int i = 0; i < n - 1; i++) {",
    "        for (int j = 0; j < n - i - 1; j++) {",
    "            if (arr[j] > arr[j + 1]) {",
    "                swap(arr[j], arr[j + 1]);",
    "            }",
    "        }",
    "    }",
    "}",
  ],
  java: [
    "public static void bubbleSort(int[] arr) {",
    "    int n = arr.length;",
    "    for (int i = 0; i < n - 1; i++) {",
    "        for (int j = 0; j < n - i - 1; j++) {",
    "            if (arr[j] > arr[j + 1]) {",
    "                int temp = arr[j];",
    "                arr[j] = arr[j + 1];",
    "                arr[j + 1] = temp;",
    "            }",
    "        }",
    "    }",
    "}",
  ],
};

const fileNames = {
  pseudocode: "bubble_sort.txt",
  javascript: "bubble_sort.js",
  python: "bubble_sort.py",
  cpp: "bubble_sort.cpp",
  java: "BubbleSort.java",
};

function TypingCode({ language }) {
  const codeLines = heroCodeSnippets[language] || heroCodeSnippets.pseudocode;
  const [visibleLines, setVisibleLines] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);

  useEffect(() => {
    setVisibleLines(0);
    setCurrentChar(0);
  }, [language]);

  useEffect(() => {
    if (visibleLines >= codeLines.length) {
      const timer = setTimeout(() => {
        setVisibleLines(0);
        setCurrentChar(0);
      }, 3000);
      return () => clearTimeout(timer);
    }

    const line = codeLines[visibleLines];
    const totalChars = line.length;

    if (currentChar >= totalChars) {
      const timer = setTimeout(() => {
        setVisibleLines((v) => v + 1);
        setCurrentChar(0);
      }, 80);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setCurrentChar((c) => c + 1);
    }, 18 + Math.random() * 12);

    return () => clearTimeout(timer);
  }, [visibleLines, currentChar, codeLines]);

  return (
    <div className="font-mono text-[13px] leading-relaxed">
      {codeLines.map((line, i) => {
        if (i > visibleLines) return null;

        const displayText = i === visibleLines ? line.slice(0, currentChar) : line;
        const showCursor = i === visibleLines;

        return (
          <div key={`${language}-${i}`} className="flex">
            <span className="w-8 text-right pr-4 text-gray-600 select-none shrink-0">
              {i + 1}
            </span>
            <span className="text-gray-300">
              {displayText}
              {showCursor && (
                <span
                  className="inline-block w-[2px] h-[14px] bg-kitahub-gold ml-0.5 align-middle"
                  style={{ animation: "typing-cursor 1s step-end infinite" }}
                />
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function Hero() {
  const { language } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center hero-mesh overflow-hidden">
      {/* Grid overlay */}
      <div className="absolute inset-0 hero-grid" />

      {/* Floating orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-[15%] w-2 h-2 bg-kitahub-gold rounded-full animate-pulse-slow" />
        <div className="absolute top-1/3 right-[20%] w-1.5 h-1.5 bg-white rounded-full animate-float" />
        <div className="absolute bottom-1/3 left-[25%] w-1 h-1 bg-kitahub-blue rounded-full animate-float-delay" />
        <div className="absolute top-[60%] right-[15%] w-2.5 h-2.5 bg-kitahub-purple/50 rounded-full animate-pulse-slow" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-[20%] right-[35%] w-1.5 h-1.5 bg-kitahub-gold/60 rounded-full animate-float" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 lg:pt-40 lg:pb-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-white/90 text-sm font-medium mb-8">
                <Sparkles className="w-4 h-4 text-kitahub-gold" />
                <span>500+ production-ready algorithms</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6"
            >
              The Algorithm
              <br />
              Library for
              <br />
              <span className="text-gradient-brand">Modern Devs</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-lg text-white/60 mb-10 max-w-md leading-relaxed"
            >
              Explore classic algorithms with step-by-step visualizations, or
              discover AI-generated solutions crafted by Kitahub.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/algorithms/known"
                className="group inline-flex items-center gap-2.5 px-8 py-4 bg-white text-kitahub-navy rounded-full font-semibold text-base hover:bg-gray-50 transition-all duration-300 shadow-2xl shadow-black/20 hover:shadow-black/30 hover:-translate-y-0.5"
              >
                Explore Algorithms
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/algorithms/generated"
                className="group inline-flex items-center gap-2.5 px-8 py-4 glass text-white rounded-full font-semibold text-base hover:bg-white/15 transition-all duration-300"
              >
                <Play className="w-4 h-4" />
                Kitahub Generated
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-12 flex items-center gap-6 text-sm text-white/40"
            >
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full" />
                Free to use
              </span>
              <span className="w-px h-4 bg-white/10" />
              <span>Interactive visualizations</span>
              <span className="w-px h-4 bg-white/10" />
              <span>Copy-paste code</span>
            </motion.div>
          </div>

          {/* Right: Code Window */}
          <motion.div
            initial={{ opacity: 0, x: 40, rotateY: -10 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="code-window glow-gold">
              <div className="code-window-dots">
                <div className="code-window-dot bg-[#ff5f57]" />
                <div className="code-window-dot bg-[#febc2e]" />
                <div className="code-window-dot bg-[#28c840]" />
                <span className="ml-4 text-xs text-gray-500 font-mono">
                  {fileNames[language] || "bubble_sort.txt"}
                </span>
                <div className="ml-auto">
                  <LanguageDropper variant="compact" />
                </div>
              </div>
              <div className="p-5 min-h-[320px]">
                <TypingCode language={language} />
              </div>
              <div className="px-5 py-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs text-gray-600 font-mono">O(n&sup2;)</span>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 text-[10px] font-medium bg-kitahub-gold/20 text-kitahub-gold rounded">
                    SORTING
                  </span>
                  <span className="px-2 py-0.5 text-[10px] font-medium bg-green-500/20 text-green-400 rounded">
                    IN-PLACE
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
