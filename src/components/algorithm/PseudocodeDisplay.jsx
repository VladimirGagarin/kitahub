"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";

function parsePseudocode(code) {
  if (!code) return [];
  return code.split("\n").filter((line) => line.trim().length > 0);
}

function getIndentLevel(line) {
  const match = line.match(/^(\s*)/);
  return match ? Math.floor(match[1].length / 2) : 0;
}

const KEYWORDS = [
  "PROCEDURE", "END", "FOR", "WHILE", "IF", "THEN", "ELSE", "DO",
  "RETURN", "SWAP", "APPEND", "FROM", "TO", "DOWN", "TO", "AND", "OR",
  "NOT", "IN", "STEP", "REPEAT", "UNTIL", "CALL", "FUNCTION",
];

function tokenizePseudocode(line) {
  const tokens = [];
  const regex = /(\b\w+\b|[^a-zA-Z\s]+)/g;
  let match;
  while ((match = regex.exec(line)) !== null) {
    const word = match[0];
    if (KEYWORDS.includes(word)) {
      tokens.push({ type: "keyword", value: word });
    } else if (/^\d+$/.test(word)) {
      tokens.push({ type: "number", value: word });
    } else if (/^[A-Z][a-z]/.test(word) || /^[a-z]/.test(word)) {
      tokens.push({ type: "plain", value: word });
    } else {
      tokens.push({ type: "punct", value: word });
    }
  }
  return tokens;
}

const TOKEN_COLORS = {
  keyword: "#ff7b72",
  number: "#79c0ff",
  plain: "#e6edf3",
  punct: "#8b949e",
};

export default function PseudocodeDisplay({ code, currentStep, steps = [] }) {
  const lines = parsePseudocode(code);
  const step = steps[currentStep];
  const highlightLine = step?.codeLine ?? -1;
  const highlightLines = step?.codeLines ?? (highlightLine >= 0 ? [highlightLine] : []);
  const lineRefs = useRef({});

  useEffect(() => {
    if (highlightLine >= 0 && lineRefs.current[highlightLine]) {
      lineRefs.current[highlightLine].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [highlightLine]);

  if (lines.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-gray-400 text-sm">
        No pseudocode available
      </div>
    );
  }

  return (
    <div className="bg-gray-900 rounded-xl overflow-hidden h-full flex flex-col">
      <div className="px-4 py-2 bg-gray-800 border-b border-gray-700 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
        </div>
        <span className="text-[10px] text-gray-400 uppercase font-semibold ml-2">Pseudocode</span>
      </div>
      <div className="p-3 overflow-y-auto flex-1 font-mono text-[11px] leading-5">
        {lines.map((line, idx) => {
          const isHighlighted = highlightLines.includes(idx);
          const indent = getIndentLevel(line);
          return (
            <motion.div
              key={idx}
              ref={(el) => { lineRefs.current[idx] = el; }}
              animate={
                isHighlighted
                  ? { backgroundColor: "rgba(255,215,0,0.15)", scale: [1, 1.03, 1] }
                  : { backgroundColor: "transparent", scale: 1 }
              }
              transition={{ duration: 0.3 }}
              className={`flex items-start rounded-md px-2 -mx-2 transition-all ${
                isHighlighted ? "ring-1 ring-kitahub-gold/50 shadow-lg shadow-kitahub-gold/5" : ""
              }`}
              style={{ paddingLeft: `${indent * 12 + 8}px` }}
            >
              <span className={`select-none w-5 text-right pr-2 shrink-0 ${isHighlighted ? "text-kitahub-gold" : "text-gray-600"}`}>
                {idx + 1}
              </span>
              <span className="flex-1 whitespace-pre">
                {tokenizePseudocode(line.trim()).map((token, ti) => (
                  <span key={ti} style={{ color: isHighlighted && token.type === "plain" ? "#f0e68c" : TOKEN_COLORS[token.type] || TOKEN_COLORS.plain }}>
                    {token.value}
                  </span>
                ))}
              </span>
              {isHighlighted && (
                <motion.span
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="shrink-0 ml-1 mt-0.5"
                >
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-kitahub-gold animate-pulse" />
                </motion.span>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
