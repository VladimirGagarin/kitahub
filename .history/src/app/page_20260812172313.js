'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  ArrowRight, 
  Star, 
  Code, 
  Brain, 
  TrendingUp,
  Zap,
  Shield,
  BookOpen,
  Github,
  Twitter,
  Linkedin,
  Youtube,
  ChevronRight,
  Download,
  Sparkles
} from 'lucide-react';

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Navbar */}
      <Navbar isScrolled={isScrolled} />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Stats Bar */}
      <StatsBar />
      
      {/* Categories */}
      <CategoriesSection />
      
      {/* Featured Algorithms */}
      <FeaturedAlgorithms />
      
      {/* How It Works */}
      <HowItWorks />
      
      {/* Why Choose Kitahub */}
      <WhyChooseUs />
      
      {/* Testimonials */}
      <Testimonials />
      
      {/* Newsletter */}
      <Newsletter />
      
      {/* Footer */}
      <Footer />
    </div>
  );
}