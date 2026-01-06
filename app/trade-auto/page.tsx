"use client";

import React, { useState, useEffect } from 'react';
import { ArrowRight, Bot, Users, FlaskConical, Sparkles, Zap, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function TradingEdge() {
  const [showLogo, setShowLogo] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowLogo((prev) => !prev);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black text-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-yellow-500/3 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 px-4 py-16">
        <div className="max-w-7xl mx-auto">
         <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-8 shadow-2xl shadow-yellow-500/5">
                   {/* Header */}
                   <div className="text-center mb-8">
                     <div className="relative h-[130px] mb-0 flex items-center justify-center">
                       {/* Text Version */}
                       <h1 
                         className={`absolute transition-all duration-1000 transform ${
                           !showLogo ? 'opacity-100 scale-100 blur-0 translate-y-0' : 'opacity-0 scale-90 blur-sm translate-y-4'
                         } text-yellow-500 text-5xl font-black tracking-tighter drop-shadow-2xl`}
                       >
                         QUOSSI
                       </h1>
                       
                       {/* Logo Version */}
                       <div 
                         className={`absolute transition-all duration-1000 transform ${
                           showLogo ? 'opacity-100 scale-100 blur-0 translate-y-0' : 'opacity-0 scale-90 blur-sm -translate-y-4'
                         }`}
                       >
                         <Image
                           src="/image-removebg-preview.png"
                           alt="Quossi Logo"
                           width={150}
                           height={150}
                           className="w-32 h-32 object-contain drop-shadow-2xl"
                         />
                       </div>
                     </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white via-yellow-200 to-yellow-500 bg-clip-text text-transparent flex items-center justify-center">
              Choose Your Trading{' '}
              <span className="text-yellow-500">Edge</span>
            </h1>
            <p className="text-gray-300 text-xl max-w-3xl mx-auto leading-relaxed">
              Whether you prefer full automation or guided expertise, we have the
              perfect solution for your trading journey.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Automate Trading Card */}
            <div className="group bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/50 rounded-3xl p-8 hover:border-yellow-500/30 hover:bg-zinc-900/80 transition-all duration-500 hover:shadow-2xl hover:shadow-yellow-500/10 hover:-translate-y-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-yellow-500/10 rounded-xl group-hover:bg-yellow-500/20 transition-colors">
                  <Bot className="w-6 h-6 text-yellow-500" />
                </div>
                <h2 className="text-xl font-bold text-white group-hover:text-yellow-400 transition-colors">Automate Trading</h2>
              </div>
              <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/20 rounded-full px-3 py-1 mb-6">
                <Zap className="w-3 h-3 text-yellow-500" />
                <span className="text-xs font-medium text-yellow-400">Set it and forget it</span>
              </div>

              <p className="text-gray-300 mb-8 leading-relaxed text-sm">
                Transform your trading strategies into rule-based automation — no coding required. Describe your approach and we'll build a bot that trades 24/7.
              </p>

              <div className="mb-8">
                <p className="text-sm font-semibold mb-4 text-white">What you get:</p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-yellow-500/20 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <svg className="w-3 h-3 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm text-gray-300">
                      Turn your strategies into rule-based automation{' '}
                      <span className="bg-yellow-500 text-black text-xs px-2 py-0.5 rounded ml-1 font-medium">New</span>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-yellow-500/20 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <svg className="w-3 h-3 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm text-gray-300">No coding or technical skills required</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-yellow-500/20 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <svg className="w-3 h-3 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm text-gray-300">24/7 automated execution</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-yellow-500/20 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <svg className="w-3 h-3 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm text-gray-300">Real-time monitoring & alerts</span>
                  </li>
                </ul>
              </div>

              <Link href="/start-automating">
                <button className="w-full bg-gradient-to-r from-yellow-500 to-yellow-400 hover:from-yellow-400 hover:to-yellow-300 text-black py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-yellow-500/30">
                  Start Automating
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>

            {/* Live Co-Pilot Card */}
            <div className="group bg-gradient-to-b from-yellow-500/5 to-zinc-900/50 backdrop-blur-sm border border-yellow-500/20 rounded-3xl p-8 hover:border-yellow-500/50 hover:bg-gradient-to-b hover:from-yellow-500/10 hover:to-zinc-900/80 transition-all duration-500 hover:shadow-2xl hover:shadow-yellow-500/20 hover:-translate-y-2 relative">
              <div className="absolute -top-3 -right-3">
                <div className="bg-yellow-500 text-black text-xs px-3 py-1 rounded-full font-bold shadow-lg">
                  🔥 Popular
                </div>
              </div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-yellow-500/10 rounded-xl group-hover:bg-yellow-500/20 transition-colors">
                  <Users className="w-6 h-6 text-yellow-500" />
                </div>
                <h2 className="text-xl font-bold text-white group-hover:text-yellow-400 transition-colors">Live Co-Pilot</h2>
              </div>
              <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/20 rounded-full px-3 py-1 mb-6">
                <TrendingUp className="w-3 h-3 text-yellow-500" />
                <span className="text-xs font-medium text-yellow-400">Expert guidance, real-time</span>
              </div>

              <p className="text-gray-300 mb-8 leading-relaxed text-sm">
                Trade with AI-powered insights and live expert support. Get real-time analysis and personalized suggestions whenever you need them.
              </p>

              <div className="mb-8">
                <p className="text-sm font-semibold mb-4 text-white">What you get:</p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-yellow-500/20 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <svg className="w-3 h-3 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm text-gray-300">
                      Live market analysis with AI assistance{' '}
                      <span className="bg-yellow-500 text-black text-xs px-2 py-0.5 rounded ml-1 font-medium">New</span>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-yellow-500/20 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <svg className="w-3 h-3 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm text-gray-300">Real-time trade suggestions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-yellow-500/20 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <svg className="w-3 h-3 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm text-gray-300">Voice & chat support with experts</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-yellow-500/20 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <svg className="w-3 h-3 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm text-gray-300">Personalized strategy recommendations</span>
                  </li>
                </ul>
              </div>

              <Link href="/live-co-pilot">
                <button className="w-full bg-gradient-to-r from-yellow-500 to-yellow-400 hover:from-yellow-400 hover:to-yellow-300 text-black py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-yellow-500/30">
                  Go Live
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>

            {/* Backtest Wizard Card */}
            <div className="group bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/50 rounded-3xl p-8 hover:border-yellow-500/30 hover:bg-zinc-900/80 transition-all duration-500 hover:shadow-2xl hover:shadow-yellow-500/10 hover:-translate-y-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-yellow-500/10 rounded-xl group-hover:bg-yellow-500/20 transition-colors">
                  <FlaskConical className="w-6 h-6 text-yellow-500" />
                </div>
                <h2 className="text-xl font-bold text-white group-hover:text-yellow-400 transition-colors">Backtest Wizard</h2>
              </div>
              <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/20 rounded-full px-3 py-1 mb-6">
                <FlaskConical className="w-3 h-3 text-yellow-500" />
                <span className="text-xs font-medium text-yellow-400">Test before you trade</span>
              </div>

              <p className="text-gray-300 mb-8 leading-relaxed text-sm">
                Put any strategy to the test with historical data. Backtest up to 500 trades or pit two strategies against each other to find your edge.
              </p>

              <div className="mb-8">
                <p className="text-sm font-semibold mb-4 text-white">What you get:</p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-yellow-500/20 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <svg className="w-3 h-3 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm text-gray-300">
                      Test any strategy on historical data{' '}
                      <span className="bg-yellow-500 text-black text-xs px-2 py-0.5 rounded ml-1 font-medium">New</span>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-yellow-500/20 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <svg className="w-3 h-3 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm text-gray-300">Backtest up to 500 trades</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-yellow-500/20 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <svg className="w-3 h-3 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm text-gray-300">Compare two strategies head-to-head</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-yellow-500/20 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <svg className="w-3 h-3 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm text-gray-300">Detailed performance analytics</span>
                  </li>
                </ul>
              </div>

              <Link href="/charts">
                <button className="w-full bg-gradient-to-r from-yellow-500 to-yellow-400 hover:from-yellow-400 hover:to-yellow-300 text-black py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-yellow-500/30">
                  Start Backtest
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center">
            <p className="text-sm text-gray-500">
              Your trading edge, powered by AI.
            </p>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
