"use client";

import { motion } from "framer-motion";

function BlockValue({ value, index, step }) {
  const isI = step.i === index;
  const isJ = step.j === index;
  const isK = step.k === index;
  const isLeft = step.left === index;
  const isRight = step.right === index;
  const isMid = step.searchIndex === index;
  const isHighlighted = step.highlighted?.includes(index);
  const isSorted = step.sorted?.includes(index);
  const isFound = step.found && isMid;

  let bg = "bg-white dark:bg-gray-800 border-kitahub-navy/20 dark:border-kitahub-blue/30 text-kitahub-navy dark:text-kitahub-blue";
  if (isFound) bg = "bg-green-500 border-green-500 text-white";
  else if (step.found === false && isMid) bg = "bg-gray-400 dark:bg-gray-600 border-gray-400 text-white/60";
  else if (isMid) bg = "bg-kitahub-purple border-kitahub-purple text-white shadow-lg shadow-kitahub-purple/30";
  else if (isSorted) bg = "bg-green-500 border-green-500 text-white";
  else if (isHighlighted) bg = "bg-kitahub-gold border-kitahub-gold text-gray-900 shadow-lg shadow-kitahub-gold/30";

  const isStr = typeof value === "string";
  const displayVal = isStr ? (value.length > 6 ? value.slice(0, 5) + "." : value) : value;

  const markers = [];
  if (isI) markers.push({ label: "i", color: "text-kitahub-gold" });
  if (isJ) markers.push({ label: "j", color: "text-kitahub-purple" });
  if (isK) markers.push({ label: "k", color: "text-blue-500" });
  if (isLeft && !isI) markers.push({ label: "L", color: "text-blue-500" });
  if (isRight && !isJ) markers.push({ label: "R", color: "text-pink-500" });
  if (isMid && !isK) markers.push({ label: "mid", color: "text-kitahub-purple" });

  return (
    <div className="flex flex-col items-center gap-0.5">
      {markers.length > 0 && (
        <div className="flex gap-1">
          {markers.map((m) => (
            <motion.span
              key={m.label}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`text-[10px] font-mono font-bold ${m.color}`}
            >
              {m.label}
            </motion.span>
          ))}
        </div>
      )}
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className={`rounded-lg flex items-center justify-center border-2 font-mono font-bold text-sm min-w-[44px] px-2.5 py-1.5 ${bg} ${
          isStr ? "text-[11px] min-w-[52px]" : ""
        }`}
      >
        {displayVal}
      </motion.div>
    </div>
  );
}

export default function StepChain({ steps, currentStep, visibleCount = 4 }) {
  if (!steps || steps.length === 0) return null;

  const start = Math.max(0, currentStep - 1);
  const visible = steps.slice(start, start + visibleCount);

  return (
    <div className="flex items-center gap-1 overflow-x-auto py-2 px-1">
      {visible.map((step, vi) => {
        const absoluteIndex = start + vi;
        const isCurrent = absoluteIndex === currentStep;
        return (
          <div key={absoluteIndex} className="flex items-center gap-1 shrink-0">
            {vi > 0 && (
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-gray-400 dark:text-gray-600 text-lg font-bold mx-0.5"
              >
                →
              </motion.span>
            )}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: vi * 0.05 }}
              className={`flex items-center gap-1 px-2 py-1.5 rounded-xl border-2 transition-all ${
                isCurrent
                  ? "border-kitahub-gold dark:border-kitahub-gold bg-kitahub-gold/5 shadow-lg shadow-kitahub-gold/10"
                  : "border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 opacity-60"
              }`}
            >
              <span className="text-[9px] font-mono text-gray-400 dark:text-gray-600 w-4 text-right">
                {absoluteIndex}
              </span>
              <div className="flex items-center gap-1">
                {step.data?.map((val, idx) => (
                  <BlockValue key={idx} value={val} index={idx} step={step} />
                ))}
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
