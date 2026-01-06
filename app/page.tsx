'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BarChart2, Shield, Zap, Menu, X, Bot, Users, FlaskConical } from 'lucide-react';
import ParticlesBackground from './ParticlesBackground';

interface Feature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
  link: string;
}

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const features: Feature[] = [
    {
      icon: Zap,
      title: "Automate Trading",
      desc: "Set up automated trading rules to execute trades without manual intervention.",
      link: "/trade-auto"
    },
    {
      icon: Bot,
      title: "Live Copilot",
      desc: "Get real-time assistance and insights for your trading decisions.",
      link: "/live-co-pilot"
    },
    {
      icon: BarChart2,
      title: "Backtesting",
      desc: "Test your strategies against historical data to ensure they perform well.",
      link: "/backtesting"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden selection:bg-yellow-500/30">
      <ParticlesBackground />
      
      {/* Navigation */}
      <nav className="relative z-50 px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="text-xl sm:text-2xl font-black tracking-tighter text-yellow-500">QUOSSI</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          <Link href="/signin" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
            Sign In
          </Link>
          <Link
            href="/signup"
            className="bg-yellow-500 hover:bg-yellow-400 text-black px-4 lg:px-5 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2 text-gray-400 hover:text-white transition-colors md:hidden"
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-xl transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className={`flex flex-col items-center justify-center h-full gap-8 text-2xl font-bold transition-all duration-500 delay-100 ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Link href="/signin" onClick={() => setIsMenuOpen(false)} className="hover:text-yellow-500 transition-colors">Sign In</Link>
          <Link href="/signup" onClick={() => setIsMenuOpen(false)} className="text-yellow-500 hover:text-yellow-400 transition-colors">Get Started</Link>
        </div>
      </div>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center pt-20 pb-32 px-4 text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] bg-yellow-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        {/* Background Floating Logo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <div className="opacity-40 blur-sm" style={{ animation: 'float-logo 8s ease-in-out infinite' }}>
            <img
              src="/image-removebg-preview.png"
              alt="Background Logo"
              className="w-[600px] h-[600px] sm:w-[800px] sm:h-[800px] md:w-[1000px] md:h-[1000px] lg:w-[1200px] lg:h-[1200px] xl:w-[1500px] xl:h-[1500px] object-contain"
              onError={(e) => {
                console.error('Logo failed to load:', e);
                // Fallback to text logo if image fails
                e.currentTarget.style.display = 'none';
                const fallback = document.createElement('div');
                fallback.className = 'text-6xl font-black text-yellow-500 opacity-40 blur-sm';
                fallback.textContent = 'QUOSSI';
                fallback.style.animation = 'float-logo 8s ease-in-out infinite';
                e.currentTarget.parentElement?.appendChild(fallback);
              }}
            />
          </div>
        </div>
        <style>{`
          @keyframes float-logo {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-40px); }
          }
        `}</style>

        <div className="animate-fade-in-up space-y-6 sm:space-y-8 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-6xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tighter leading-tight">
            Your Trading Logic, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              Perfected.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Track every move, refine every decision, and automate your strategies — Quossi makes your trading precise, consistent, and effortless.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/signup"
              className="group relative px-8 py-4 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-full text-lg transition-all hover:shadow-[0_0_40px_-10px_rgba(234,179,8,0.5)] flex items-center"
            >
              Start Trading Now
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-16 sm:mt-24 md:mt-32 max-w-6xl mx-auto w-full px-4">
          {features.map((feature, i) => (
            <div key={i} className="bg-zinc-900/30 backdrop-blur-sm border border-zinc-800/50 p-6 sm:p-8 rounded-2xl hover:border-yellow-500/30 transition-colors group">
              <feature.icon className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg sm:text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm sm:text-base">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}