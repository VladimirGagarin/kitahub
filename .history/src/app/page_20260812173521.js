"use client";

import { motion } from "framer-motion";
import { Search, ArrowRight, Sparkles, Code, Brain } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-kitahub-navy via-kitahub-navy-light to-kitahub-blue">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-kitahub-gold rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white mb-6"
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-sm">
              Discover 500+ Production-Ready Algorithms
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
          >
            Your Algorithm Library
            <span className="block text-kitahub-gold">
              For Modern Developers
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-white/80 mb-8 max-w-2xl mx-auto"
          >
            Discover, buy, and implement cutting-edge algorithms in minutes. No
            complex setup. Just results.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="max-w-2xl mx-auto mb-8"
          >
            <div className="relative">
              <input
                type="text"
                placeholder="Search for algorithms..."
                className="w-full px-6 py-4 pl-14 bg-white rounded-full text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-kitahub-gold/50 shadow-xl"
              />
              <Search className="absolute left-5 top-4 w-6 h-6 text-gray-400" />
              <button className="absolute right-2 top-2 px-6 py-2 bg-kitahub-navy text-white rounded-full hover:bg-kitahub-navy-light transition-colors">
                Search
              </button>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link href="/algorithms">
              <button className="px-8 py-4 bg-white text-kitahub-navy rounded-full font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2 shadow-lg">
                Browse Algorithms
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
            <Link href="/about">
              <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white/10 transition-colors">
                Learn More
              </button>
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-8 text-white/60"
          >
            <div className="flex items-center gap-2">
              <Code className="w-5 h-5" />
              <span>500+ Algorithms</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 fill-kitahub-gold text-kitahub-gold" />
              <span>4.8/5 Average Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5" />
              <span>50+ Categories</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
