"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, CheckCircle, XCircle, Gauge } from "lucide-react";

const PUZZLE_SPEEDS = [
  { label: "0.5x", value: 1400 },
  { label: "1x", value: 700 },
  { label: "2x", value: 350 },
];

function TypewriterText({ text, onComplete }) {
  const [displayed, setDisplayed] = useState("");
  const timerRef = useRef(null);

  useEffect(() => {
    if (!text) return;
    let i = 0;
    timerRef.current = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(timerRef.current);
        onComplete?.();
      }
    }, 12);
    return () => clearInterval(timerRef.current);
  }, [text, onComplete]);

  return <span>{displayed}</span>;
}

function PuzzleBlockViz({ data, steps, isPlaying }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef(null);
  const delay = PUZZLE_SPEEDS.find((s) => s.label === speed + "x")?.value || 700;

  useEffect(() => {
    setPlaying(false);
    setCurrentStep(0);
  }, [data, steps]);

  useEffect(() => {
    if (!playing || !steps || currentStep >= steps.length - 1) return;
    timerRef.current = setTimeout(() => {
      setCurrentStep((s) => s + 1);
    }, delay);
    return () => clearTimeout(timerRef.current);
  }, [playing, currentStep, steps, delay]);

  useEffect(() => {
    if (playing && steps && currentStep >= steps.length - 1) {
      setPlaying(false);
    }
  }, [currentStep, steps, playing]);

  useEffect(() => {
    if (isPlaying && steps && steps.length > 0) {
      setPlaying(true);
    }
  }, [isPlaying, steps]);

  const handleReplay = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setCurrentStep(0);
    setPlaying(true);
  };

  const handleTogglePlay = () => {
    if (currentStep >= (steps?.length || 0) - 1) {
      setCurrentStep(0);
    }
    setPlaying(!playing);
  };

  if (!steps || steps.length === 0) return null;

  const step = steps[currentStep];

  return (
    <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-center gap-3 mb-3">
        <div className="flex gap-1">
          {PUZZLE_SPEEDS.map((opt) => (
            <button
              key={opt.label}
              onClick={() => setSpeed(parseFloat(opt.label))}
              className={`px-2 py-0.5 text-[9px] font-semibold rounded transition-colors ${
                speed === parseFloat(opt.label)
                  ? "bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 flex-wrap min-h-[60px]">
        {data.map((value, idx) => {
          const isHighlighted = step?.highlighted?.includes(idx);
          const isSorted = step?.sorted?.includes(idx);
          const isI = step?.i === idx;
          const isJ = step?.j === idx;

          return (
            <div key={idx} className="flex flex-col items-center gap-1">
              {isI && (
                <motion.span
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-[10px] font-mono font-bold text-kitahub-gold"
                >
                  i
                </motion.span>
              )}
              <motion.div
                key={`${idx}-${currentStep}`}
                initial={{ scale: 1 }}
                animate={
                  isHighlighted
                    ? { scale: [1, 1.12, 1], transition: { duration: 0.3 } }
                    : {}
                }
                className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-mono font-bold border-2 transition-all duration-200 ${
                  isHighlighted
                    ? "bg-kitahub-gold border-kitahub-gold text-gray-900 shadow-lg shadow-kitahub-gold/30"
                    : isSorted
                    ? "bg-green-500 border-green-500 text-white"
                    : "bg-white dark:bg-gray-800 border-kitahub-navy dark:border-kitahub-blue text-kitahub-navy dark:text-kitahub-blue"
                }`}
              >
                {value}
              </motion.div>
              {isJ && (
                <motion.span
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-[10px] font-mono font-bold text-kitahub-purple"
                >
                  j
                </motion.span>
              )}
            </div>
          );
        })}
      </div>

      {step?.description && (
        <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-3">
          {step.description}
        </p>
      )}

      <div className="flex items-center justify-center gap-2 mt-3">
        <button
          onClick={handleReplay}
          className="p-1.5 rounded-md bg-gray-200 dark:bg-gray-700 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
          title="Replay"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={handleTogglePlay}
          className="p-1.5 rounded-md bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900 hover:opacity-90 transition-opacity"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
        <span className="text-[10px] text-gray-400 font-mono">
          {currentStep + 1}/{steps.length}
        </span>
      </div>
    </div>
  );
}

export default function PuzzleCard({ puzzle, algorithmSlug }) {
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [showViz, setShowViz] = useState(false);

  const handleSelect = (label) => {
    if (revealed) return;
    setSelected(label);
    setRevealed(true);
  };

  const categoryConfig = {
    reality: { emoji: "📚", label: "Reality Scenario", color: "from-blue-500 to-indigo-600" },
    math: { emoji: "🧮", label: "Math Problem", color: "from-amber-500 to-orange-600" },
    science: { emoji: "🔬", label: "Science Scenario", color: "from-emerald-500 to-teal-600" },
    logic: { emoji: "🧩", label: "Logic Puzzle", color: "from-purple-500 to-pink-600" },
  };

  const cat = categoryConfig[puzzle.category] || categoryConfig.reality;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden"
    >
      <div className={`bg-gradient-to-r ${cat.color} p-3`}>
        <div className="flex items-center gap-2 text-white">
          <span className="text-base">{cat.emoji}</span>
          <span className="text-xs font-semibold">{cat.label}</span>
        </div>
      </div>

      <div className="p-5">
        <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-5">
          {puzzle.scenario}
        </p>

        <div className="space-y-2.5">
          {puzzle.options.map((option) => {
            const isSelected = selected === option.label;
            const isCorrectOption = option.label === puzzle.correctLabel;
            const showCorrect = revealed && isCorrectOption;
            const showWrong = revealed && isSelected && !isCorrectOption;

            return (
              <motion.button
                key={option.label}
                onClick={() => handleSelect(option.label)}
                disabled={revealed}
                animate={
                  showCorrect
                    ? { scale: [1, 1.05, 1], transition: { duration: 0.3 } }
                    : showWrong
                    ? { opacity: 0.4 }
                    : {}
                }
                className={`w-full flex items-center gap-3 p-3 rounded-xl text-left text-sm transition-all duration-200 border ${
                  showCorrect
                    ? "bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-700 text-green-700 dark:text-green-300"
                    : showWrong
                    ? "bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800 text-red-400 line-through"
                    : isSelected
                    ? "bg-kitahub-navy/10 dark:bg-kitahub-gold/10 border-kitahub-navy dark:border-kitahub-gold"
                    : "bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                } ${revealed ? "cursor-default" : "cursor-pointer"}`}
              >
                <span
                  className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    showCorrect
                      ? "bg-green-500 text-white"
                      : showWrong
                      ? "bg-red-400 text-white"
                      : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                  }`}
                >
                  {showCorrect ? <CheckCircle className="w-4 h-4" /> : showWrong ? <XCircle className="w-4 h-4" /> : option.label}
                </span>
                <span className="text-gray-700 dark:text-gray-300">{option.text}</span>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-5 overflow-hidden"
            >
              <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  <TypewriterText key={puzzle.explanation} text={puzzle.explanation} />
                </p>
              </div>

              {puzzle.vizData && puzzle.vizSteps && (
                <div className="mt-4">
                  {!showViz ? (
                    <button
                      onClick={() => setShowViz(true)}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900 text-sm font-semibold rounded-full hover:opacity-90 transition-opacity"
                    >
                      <Play className="w-4 h-4" />
                      Watch it solve
                    </button>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <PuzzleBlockViz
                        key={`${JSON.stringify(puzzle.vizData)}-${puzzle.vizSteps?.length}`}
                        data={puzzle.vizData}
                        steps={puzzle.vizSteps}
                        isPlaying={showViz}
                      />
                    </motion.div>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
