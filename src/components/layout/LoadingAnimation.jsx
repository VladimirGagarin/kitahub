"use client";

export default function LoadingAnimation({ status = "waiting" }) {
  const text = status === "waiting" ? "Loading" : "Just a moment";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6">
      <div className="flex items-center gap-1 font-mono font-black text-2xl text-gray-900 dark:text-white">
        <span>Kit</span>
        <span className="text-kitahub-gold">A</span>
        <span>Hub</span>
      </div>

      <div className="flex items-center gap-2">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="loading-dot w-2.5 h-2.5 rounded-full bg-gray-300 dark:bg-gray-700"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400 font-medium animate-pulse">
        {text}...
      </p>

      <style>{`
        @keyframes dot-glow-green {
          0%, 100% {
            background-color: rgb(209,213,219);
            box-shadow: 0 0 0px rgba(34,197,94,0);
          }
          50% {
            background-color: rgb(34,197,94);
            box-shadow: 0 0 12px rgba(34,197,94,0.6);
          }
        }
        @keyframes dot-glow-gold {
          0%, 100% {
            background-color: rgb(31,41,55);
            box-shadow: 0 0 0px rgba(234,179,8,0);
          }
          50% {
            background-color: rgb(234,179,8);
            box-shadow: 0 0 12px rgba(234,179,8,0.6);
          }
        }
        .loading-dot {
          animation: dot-glow-green 1.2s ease-in-out infinite;
        }
        .dark .loading-dot {
          animation-name: dot-glow-gold;
        }
      `}</style>
    </div>
  );
}
