"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpDown,
  Search,
  GitBranch,
  GitMerge,
  Layers,
  Zap,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    id: "sorting",
    name: "Sorting",
    count: 8,
    icon: ArrowUpDown,
    gradient: "from-blue-500 to-indigo-600",
    href: "/algorithms/known?category=sorting",
  },
  {
    id: "searching",
    name: "Searching",
    count: 5,
    icon: Search,
    gradient: "from-emerald-500 to-teal-600",
    href: "/algorithms/known?category=searching",
  },
  {
    id: "graph",
    name: "Graph",
    count: 12,
    icon: GitBranch,
    gradient: "from-purple-500 to-violet-600",
    href: "/algorithms/known?category=graph",
  },
  {
    id: "tree",
    name: "Tree",
    count: 7,
    icon: GitMerge,
    gradient: "from-amber-500 to-orange-600",
    href: "/algorithms/known?category=tree",
  },
  {
    id: "dynamic-programming",
    name: "Dynamic Programming",
    count: 15,
    icon: Layers,
    gradient: "from-rose-500 to-pink-600",
    href: "/algorithms/known?category=dynamic-programming",
  },
  {
    id: "greedy",
    name: "Greedy",
    count: 6,
    icon: Zap,
    gradient: "from-cyan-500 to-sky-600",
    href: "/algorithms/known?category=greedy",
  },
];

export default function CategoryExplorer() {
  return (
    <section className="py-24 bg-white dark:bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold text-kitahub-navy dark:text-kitahub-gold uppercase tracking-wider mb-3">
            Browse by Topic
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Explore algorithm categories
          </h2>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            From fundamental sorting techniques to advanced graph algorithms — find
            exactly what you need.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <Link href={category.href} className="block group">
                <div className="relative bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-6 text-center border border-gray-100 dark:border-gray-800 hover:border-transparent hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/20 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                  <div
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${category.gradient} text-white mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-lg`}
                  >
                    <category.icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                    {category.name}
                  </h3>
                  <p className="text-xs text-gray-400 dark:text-gray-500">
                    {category.count} algorithms
                  </p>
                  <ArrowRight className="w-4 h-4 mx-auto mt-3 text-gray-300 dark:text-gray-600 group-hover:text-kitahub-navy dark:group-hover:text-kitahub-gold transition-colors" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
