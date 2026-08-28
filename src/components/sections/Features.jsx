"use client";

import { motion } from "framer-motion";
import { Eye, Code, Brain, Zap, Shield, Layers } from "lucide-react";
import KitAHub from "@/components/ui/KitAHub";

const features = [
  {
    icon: Eye,
    title: "Step-by-Step Visualizations",
    description:
      "Watch algorithms come alive with interactive animations. Step through each operation to understand exactly how they work.",
    color: "from-blue-500 to-blue-600",
    iconBg: "bg-blue-50 dark:bg-blue-500/10",
    iconColor: "text-blue-500",
  },
  {
    icon: Code,
    title: "Production-Ready Code",
    description:
      "Every algorithm ships with clean, copy-paste implementations in JavaScript. Use them directly in your projects.",
    color: "from-green-500 to-emerald-600",
    iconBg: "bg-green-50 dark:bg-green-500/10",
    iconColor: "text-green-500",
  },
  {
    icon: Brain,
    title: "AI-Generated Algorithms",
    description: (
      <>Explore novel algorithms created by <KitAHub /> AI. Pushing the boundaries of what&apos;s possible with machine learning.</>
    ),
    color: "from-purple-500 to-violet-600",
    iconBg: "bg-purple-50 dark:bg-purple-500/10",
    iconColor: "text-purple-500",
  },
  {
    icon: Zap,
    title: "Complexity Analysis",
    description:
      "Understand performance at a glance with time and space complexity breakdowns for every algorithm.",
    color: "from-amber-500 to-orange-600",
    iconBg: "bg-amber-50 dark:bg-amber-500/10",
    iconColor: "text-amber-500",
  },
  {
    icon: Layers,
    title: "Curated Categories",
    description:
      "From sorting to dynamic programming, graph traversal to tree operations. Browse by category or search by name.",
    color: "from-rose-500 to-pink-600",
    iconBg: "bg-rose-50 dark:bg-rose-500/10",
    iconColor: "text-rose-500",
  },
  {
    icon: Shield,
    title: "Thoroughly Tested",
    description:
      "Every implementation is rigorously tested for correctness. Trust your algorithms to work every time.",
    color: "from-cyan-500 to-teal-600",
    iconBg: "bg-cyan-50 dark:bg-cyan-500/10",
    iconColor: "text-cyan-500",
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-[#080d19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold text-kitahub-navy dark:text-kitahub-gold uppercase tracking-wider mb-3">
            Why <KitAHub />
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Everything you need to master algorithms
          </h2>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Whether you&apos;re preparing for interviews, building products, or learning
            computer science fundamentals — we&apos;ve got you covered.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative bg-white dark:bg-gray-800/50 rounded-2xl p-8 border border-gray-100 dark:border-gray-800 hover:border-gray-200 dark:hover:border-gray-700 transition-all duration-300 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/20 hover:-translate-y-1"
            >
              <div
                className={`w-12 h-12 rounded-xl ${feature.iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
              <div
                className={`absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r ${feature.color} rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
