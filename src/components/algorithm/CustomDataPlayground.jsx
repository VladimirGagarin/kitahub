"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FlaskConical, Info, Zap, RotateCcw, CheckCircle2, AlertCircle, Beaker, Clock,
  Upload, FileText, Hash, AlertTriangle,
} from "lucide-react";
import { computeResult, engineGuidance, getEngineCategory } from "@/lib/algorithm-engine";

const DAILY_LIMIT = 3;
const MAX_FILE_BYTES = 10 * 1024 * 1024;

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function usageKey(userId) {
  return `kitahub-engine-${userId || "guest"}`;
}

function loadUsage(userId) {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(usageKey(userId));
    if (!raw) return { date: todayKey(), count: 0 };
    const parsed = JSON.parse(raw);
    if (parsed.date !== todayKey()) return { date: todayKey(), count: 0 };
    return parsed;
  } catch {
    return { date: todayKey(), count: 0 };
  }
}

function saveUsage(userId, usage) {
  try {
    localStorage.setItem(usageKey(userId), JSON.stringify(usage));
  } catch {}
}

function maxLengthFor(category) {
  if (category === "graph") return 10;
  if (category === "dp" || category === "backtracking") return 1;
  if (category === "maze") return 400;
  if (category === "math-solver") return 10;
  if (category === "business") return 100;
  return 10;
}

function elementCount(category, mainText) {
  if (category === "graph") {
    return mainText.split(/[\s,;]+/).filter(Boolean).length;
  }
  if (category === "maze") {
    return mainText.replace(/\s+/g, "").length;
  }
  if (category === "math-solver") {
    return (mainText.match(/-?\d+(?:\.\d+)?/g) || []).length;
  }
  return mainText.split(/[\s,;|]+/).filter(Boolean).length;
}

export default function CustomDataPlayground({ algorithm, user }) {
  const [main, setMain] = useState("");
  const [secondary, setSecondary] = useState("");
  const [label, setLabel] = useState("");
  const [fileName, setFileName] = useState("");
  const fileRef = useRef(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [usageOverride, setUsageOverride] = useState(null);
  const [focused, setFocused] = useState(false);

  const category = getEngineCategory(algorithm);
  const guidance = engineGuidance(algorithm);
  const maxLen = maxLengthFor(category);
  const usesSearchSecondary = category === "searching" || category === "graph";
  const storageKey = usageKey(user?.id);
  const usage =
    usageOverride?.key === storageKey
      ? usageOverride.value
      : typeof window === "undefined"
        ? { date: todayKey(), count: 0 }
        : loadUsage(user?.id);
  const usedToday = usage?.date === todayKey() ? usage.count : 0;
  const remaining = Math.max(0, DAILY_LIMIT - usedToday);

  const countElements = elementCount(category, main);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) {
      setError("File is too large. Maximum size is 10 MB.");
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      const stripped = text.replace(/^\uFEFF/, "");
      const lines = stripped.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      let body = lines.join(", ");
      if (lines.length > 1) {
        const first = lines[0].split(/[\s,;|\t]+/).filter(Boolean).length;
        const second = (lines[1] || "").split(/[\s,;|\t]+/).filter(Boolean).length;
        if (first === second && /^[A-Za-z_][\w\s-]*$/.test(lines[0]) && !/^[\d.,-]+\s*$/.test(lines[0])) {
          body = lines.slice(1).join(", ");
        }
      }
      setMain(body);
      setFileName(file.name);
      setError("");
    };
    reader.onerror = () => {
      setError("Could not read the file. Please try again.");
    };
    reader.readAsText(file, "UTF-8");
    e.target.value = "";
  };

  const handleSubmit = () => {
    setError("");
    setResult(null);

    if (!main.trim()) {
      setError("Please enter your data first.");
      return;
    }

    if (remaining <= 0) {
      setError("You have used all 3 daily chances. Come back tomorrow!");
      return;
    }

    if (countElements > maxLen) {
      setError(`Data is too long. This algorithm accepts up to ${maxLen} ${maxLen === 1 ? "item" : "items"}${maxLen === 1 ? " (a single number)" : ""}.`);
      return;
    }

    const res = computeResult(algorithm, main, secondary);
    if (!res.ok) {
      setError(res.error || "Could not compute a result. Check your input.");
      return;
    }

    const nextUsage = { date: todayKey(), count: usedToday + 1 };
    setUsageOverride({ key: storageKey, value: nextUsage });
    saveUsage(user?.id, nextUsage);
    setResult({ ...res, listLabel: label.trim() || "Items" });
  };

  const handleReset = () => {
    setMain("");
    setSecondary("");
    setLabel("");
    setFileName("");
    setResult(null);
    setError("");
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="p-5 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-kitahub-gold/10 flex items-center justify-center">
            <FlaskConical className="w-5 h-5 text-kitahub-gold" />
          </div>
          <div>
            <h2 className="font-bold text-gray-900 dark:text-white">Test With Your Own Data</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Run <strong>{algorithm.name}</strong> on your custom input
              {!user && <span className="ml-1 text-kitahub-gold">(guest)</span>}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
              remaining > 0
                ? "bg-kitahub-gold/10 text-kitahub-gold"
                : "bg-red-100 dark:bg-red-900/30 text-red-500"
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            {remaining}/{DAILY_LIMIT} chances today
          </span>
        </div>
      </div>

      <div className="p-5 space-y-4">
        {/* Ticket notices */}
        <div className="rounded-xl border border-blue-200 dark:border-blue-900/40 bg-blue-50 dark:bg-blue-950/20 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Info className="w-4 h-4 text-blue-500" />
            <span className="text-xs font-bold text-blue-700 dark:text-blue-300 uppercase tracking-wide">
              What you need
            </span>
          </div>
          <ul className="space-y-1.5 text-xs text-blue-700 dark:text-blue-300">
            <li className="flex items-start gap-2">
              <Beaker className="w-3.5 h-3.5 mt-0.5 shrink-0" />
              <span><strong>Data needed:</strong> {guidance.data}</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="w-3.5 h-3.5 mt-0.5 shrink-0" />
              <span><strong>Example:</strong> {guidance.hint}</span>
            </li>
            <li className="flex items-start gap-2">
              <Info className="w-3.5 h-3.5 mt-0.5 shrink-0" />
              <span><strong>Max input:</strong> {maxLen === 1 ? "a single number" : `${maxLen} items`} (free tier)</span>
            </li>
            <li className="flex items-start gap-2">
              <Zap className="w-3.5 h-3.5 mt-0.5 shrink-0" />
              <span><strong>Daily limit:</strong> {remaining} of {DAILY_LIMIT} chances remaining</span>
            </li>
          </ul>
        </div>

        {/* Label + upload */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label className="flex items-center gap-1.5 text-[11px] font-semibold text-gray-500 dark:text-gray-400 mb-1">
              <Hash className="w-3 h-3" />
              What is this list? (optional)
            </label>
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="e.g. Students, Patients, Guests, Members"
              className="w-full px-4 py-2.5 rounded-xl text-sm bg-transparent border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:border-kitahub-gold/60"
            />
          </div>
          <div>
            <label className="flex items-center gap-1.5 text-[11px] font-semibold text-gray-500 dark:text-gray-400 mb-1">
              <FileText className="w-3 h-3" />
              Or upload a file (.csv / .txt, max 10 MB)
            </label>
            <input ref={fileRef} type="file" accept=".csv,.txt,text/plain,text/csv" onChange={handleFile} className="hidden" />
            <button
              onClick={() => fileRef.current?.click()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-dashed border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-kitahub-gold/60 hover:text-kitahub-gold transition-colors"
            >
              <Upload className="w-4 h-4" />
              {fileName ? fileName : "Choose file"}
            </button>
          </div>
        </div>

        {/* Input */}
        <div className={`rounded-xl border transition-colors ${focused ? "border-kitahub-gold/60" : "border-gray-200 dark:border-gray-700"}`}>
          <textarea
            value={main}
            onChange={(e) => setMain(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            rows={3}
            placeholder={guidance.hint}
            className="w-full p-4 bg-transparent text-sm text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none resize-none"
          />
          <div className="px-4 pb-3 flex items-center justify-between">
            <span className={`text-[10px] font-semibold ${countElements > maxLen ? "text-red-500" : "text-gray-400"}`}>
              {countElements}/{maxLen} {maxLen === 1 ? "value" : "values"}
            </span>
            <button onClick={handleReset} className="flex items-center gap-1 text-[10px] font-semibold text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
              <RotateCcw className="w-3 h-3" /> Clear
            </button>
          </div>
        </div>

        {usesSearchSecondary && (
          <div>
            <label className="block text-[11px] font-semibold text-gray-500 dark:text-gray-400 mb-1">
              {category === "searching" ? "Target value to find" : "Start node (optional)"}
            </label>
            <input
              value={secondary}
              onChange={(e) => setSecondary(e.target.value)}
              placeholder={category === "searching" ? "e.g. 4" : "e.g. A"}
              className="w-full px-4 py-2.5 rounded-xl text-sm bg-transparent border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 placeholder:text-gray-400 focus:outline-none focus:border-kitahub-gold/60"
            />
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={remaining <= 0}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900 hover:opacity-90 transition-opacity disabled:opacity-40"
        >
          <Zap className="w-4 h-4" />
          {remaining > 0 ? `Run Algorithm (uses 1 chance)` : "Out of chances"}
        </button>

        {error && (
          <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-sm">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className={`p-4 rounded-xl border ${
                result.found === false
                  ? "bg-amber-50 dark:bg-amber-950/20 border-amber-300 dark:border-amber-900/40"
                  : "bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-900/40"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                {result.found === false ? (
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400" />
                )}
                <span
                  className={`text-xs font-bold uppercase tracking-wide ${
                    result.found === false
                      ? "text-amber-600 dark:text-amber-400"
                      : "text-green-700 dark:text-green-300"
                  }`}
                >
                  {result.listLabel}
                </span>
              </div>
              {result.listLabel !== result.label && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                  {result.label}
                </p>
              )}

              {result.found === false && (
                <p className="text-xs text-amber-700 dark:text-amber-300 mb-2">
                  &ldquo;{result.target}&rdquo; was not found in your list of {result.items?.length ?? 0} item(s).
                  Try a different target value.
                </p>
              )}

              {Array.isArray(result.items) && result.items.length > 0 ? (
                <ol className={`space-y-1 max-h-56 overflow-y-auto pr-1 ${result.kind === "names" ? "list-none" : "list-decimal"}`}>
                  {result.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center justify-between gap-3 text-sm text-gray-800 dark:text-gray-100"
                    >
                      <span className="flex items-center gap-2">
                        {result.kind === "names" && (
                          <span className="w-6 h-6 rounded-full bg-kitahub-gold/15 text-kitahub-gold flex items-center justify-center text-[11px] font-bold shrink-0">
                            {idx + 1}
                          </span>
                        )}
                        <span className="truncate">{item}</span>
                      </span>
                      <span className="shrink-0 text-[10px] font-semibold text-gray-400 dark:text-gray-500">
                        #{idx + 1}
                      </span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="text-sm font-mono text-gray-800 dark:text-gray-100 break-words">
                  {result.label}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
