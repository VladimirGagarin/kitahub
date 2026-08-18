"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Code, Users, BookOpen, Sparkles } from "lucide-react";

const stats = [
  { icon: Code, label: "Algorithms", value: 500, suffix: "+", color: "text-kitahub-blue" },
  { icon: Users, label: "Developers", value: 10, suffix: "K+", color: "text-kitahub-gold" },
  { icon: BookOpen, label: "Categories", value: 50, suffix: "+", color: "text-green-500" },
  { icon: Sparkles, label: "Visualizations", value: 200, suffix: "+", color: "text-kitahub-purple" },
];

function AnimatedCounter({ value, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative py-20 -mt-1 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="glass-card rounded-2xl p-6 text-center hover:bg-white/[0.08] transition-all duration-300">
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 mb-4 ${stat.color} group-hover:scale-110 transition-transform duration-300`}
                >
                  <stat.icon className="w-6 h-6" />
                </div>
                <p className="text-3xl lg:text-4xl font-bold text-white mb-1">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm text-white/40 font-medium">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
