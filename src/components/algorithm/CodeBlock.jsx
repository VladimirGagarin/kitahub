"use client";

import { useState, useEffect, useRef } from "react";
import { Copy, Check, Play, Pause, RotateCcw } from "lucide-react";

const KEYWORDS = new Set([
  "function", "const", "let", "var", "return", "if", "else", "for", "while",
  "do", "switch", "case", "break", "continue", "new", "this", "class",
  "extends", "import", "from", "export", "default", "async", "await",
  "try", "catch", "throw", "finally", "typeof", "instanceof", "in", "of",
  "true", "false", "null", "undefined", "void", "delete", "yield",
  "def", "print", "self", "None", "True", "False", "elif", "lambda",
  "with", "as", "pass", "raise", "except", "finally", "nonlocal",
  "include", "using", "namespace", "std", "vector", "swap", "int", "void",
  "public", "private", "static", "string", "System", "out",
]);

const TOKEN_COLORS = {
  keyword: "#ff7b72",
  string: "#a5d6ff",
  number: "#79c0ff",
  function: "#d2a8ff",
  type: "#ffa657",
  punctuation: "#8b949e",
  plain: "#e6edf3",
};

function tokenizeLine(line) {
  const tokens = [];
  const regex = /([a-zA-Z_]\w*|\d+\.?\d*|"[^"]*"|'[^']*'|`[^`]*`|[{}()\[\];,.<>=!+\-*/%&|^~?:]|\s+)/g;
  let match;
  while ((match = regex.exec(line)) !== null) {
    const raw = match[0];
    if (/^\s+$/.test(raw)) {
      tokens.push({ type: "plain", value: raw });
    } else if (/^\d/.test(raw)) {
      tokens.push({ type: "number", value: raw });
    } else if (/^["'`]/.test(raw)) {
      tokens.push({ type: "string", value: raw });
    } else if (/^[a-zA-Z_]/.test(raw)) {
      if (KEYWORDS.has(raw)) {
        tokens.push({ type: "keyword", value: raw });
      } else if (/^[A-Z]/.test(raw)) {
        tokens.push({ type: "type", value: raw });
      } else if (regex.lastIndex < line.length && /^[({]/.test(line[regex.lastIndex])) {
        tokens.push({ type: "function", value: raw });
      } else {
        tokens.push({ type: "plain", value: raw });
      }
    } else {
      tokens.push({ type: "punctuation", value: raw });
    }
  }
  return tokens;
}

function TypewriterCode({ code, speed, onDone }) {
  const [displayedLines, setDisplayedLines] = useState([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    const lines = code.split("\n");
    setDisplayedLines(Array(lines.length).fill(""));
    setCurrentLine(0);
    setCurrentChar(0);
  }, [code]);

  useEffect(() => {
    const lines = code.split("\n");
    if (currentLine >= lines.length) {
      onDone?.();
      return;
    }
    const line = lines[currentLine];
    if (currentChar >= line.length) {
      setCurrentLine((l) => l + 1);
      setCurrentChar(0);
      return;
    }
    timerRef.current = setTimeout(() => {
      setDisplayedLines((prev) => {
        const next = [...prev];
        next[currentLine] = line.slice(0, currentChar + 1);
        return next;
      });
      setCurrentChar((c) => c + 1);
    }, speed);
    return () => clearTimeout(timerRef.current);
  }, [currentLine, currentChar, code, speed, onDone]);

  return (
    <pre className="p-4 overflow-x-auto">
      <code className="text-sm font-mono">
        {displayedLines.map((line, idx) => (
          <div key={idx} className="flex">
            <span className="select-none w-8 text-right pr-3 text-gray-600">{idx + 1}</span>
            <span>
              {tokenizeLine(line).map((token, ti) => (
                <span key={ti} style={{ color: TOKEN_COLORS[token.type] || TOKEN_COLORS.plain }}>
                  {token.value}
                </span>
              ))}
            </span>
          </div>
        ))}
      </code>
    </pre>
  );
}

export default function CodeBlock({ code, language = "javascript", autoPlay = false }) {
  const [copied, setCopied] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [typedCode, setTypedCode] = useState(null);
  const mountedRef = useRef(false);

  useEffect(() => {
    if (autoPlay && !mountedRef.current) {
      setTypedCode(code);
      setIsTyping(true);
    }
    mountedRef.current = true;
  }, [autoPlay, code]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTypewrite = () => {
    if (isTyping) {
      setIsTyping(false);
      setTypedCode(null);
    } else {
      setTypedCode(code);
      setIsTyping(true);
    }
  };

  const handleDone = () => {
    setIsTyping(false);
  };

  const displayCode = typedCode || code;

  return (
    <div className="relative bg-gray-900 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
        <span className="text-xs text-gray-400 uppercase">{language}</span>
        <div className="flex items-center gap-3">
          <button
            onClick={handleTypewrite}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-kitahub-gold transition-colors"
          >
            {isTyping ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {isTyping ? "Stop" : "Run"}
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                Copy
              </>
            )}
          </button>
        </div>
      </div>
      {isTyping ? (
        <TypewriterCode code={code} speed={18} onDone={handleDone} />
      ) : (
        <pre className="p-4 overflow-x-auto">
          <code className="text-sm font-mono">
            {displayCode.split("\n").map((line, idx) => (
              <div key={idx} className="flex">
                <span className="select-none w-8 text-right pr-3 text-gray-600">{idx + 1}</span>
                <span>
                  {tokenizeLine(line).map((token, ti) => (
                    <span key={ti} style={{ color: TOKEN_COLORS[token.type] || TOKEN_COLORS.plain }}>
                      {token.value}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </code>
        </pre>
      )}
    </div>
  );
}
