'use client';

import React, { useState } from 'react';
import { Check, Star, ArrowRight, Bot, Users, FlaskConical } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import ParticlesBackground from '../ParticlesBackground';

export default function PricingPage() {
  const [showLogo, setShowLogo] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  React.useEffect(() => {
    const interval = setInterval(() => {
      setShowLogo((prev) => !prev);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const plans = [
    {
      name: 'Free',
      price: { monthly: 0, yearly: 0 },
      description: 'Perfect for getting started',
      features: [
        'Backtest Wizard access',
        'Basic market analysis',
        'Community support',
        'Up to 100 trades/month',
        'Historical data access'
      ],
      limitations: [
        'No live trading',
        'Limited automation',
        'No AI co-pilot'
      ],
      buttonText: 'Get Started Free',
      buttonLink: '/signup',
      popular: false,
      icon: FlaskConical
    },
    {
      name: 'Basic',
      price: { monthly: 29, yearly: 290 },
      description: 'AI-powered trading insights',
      features: [
        'Live Co-Pilot access',
        'Real-time market analysis',
        'Voice & chat support',
        '500 trades/month',
        'Priority email support',
        'Mobile app access',
        'Basic automation tools'
      ],
      limitations: [
        'No full automation',
        'Limited strategy customization'
      ],
      buttonText: 'Start Basic Plan',
      buttonLink: '/signup',
      popular: true,
      icon: Users
    },
    {
      name: 'Pro',
      price: { monthly: 99, yearly: 990 },
      description: 'Full automation power',
      features: [
        'Everything in Basic',
        'Full automation access',
        '24/7 bot execution',
        'Advanced strategy builder',
        'Unlimited trades',
        'Custom indicators',
        'API access',
        'White-label options',
        'Dedicated account manager'
      ],
      limitations: [],
      buttonText: 'Go Pro',
      buttonLink: '/signup',
      popular: false,
      icon: Bot
    }
  ];

  return (
    <div className="h-screen bg-black text-white relative flex flex-col overflow-hidden">
      {/* Ambient Background Glow */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 pointer-events-none">
        <div className="w-[250px] h-[250px] md:w-[500px] md:h-[400px] bg-yellow-500/20 blur-[80px] md:blur-[120px] rounded-full animate-breathe" />
      </div>
      <div className="absolute top-[15%] right-[-10%] md:right-[-5%] w-[180px] h-[180px] md:w-[350px] md:h-[350px] bg-yellow-500/20 blur-[60px] md:blur-[100px] rounded-full pointer-events-none animate-breathe" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-0 left-[-10%] w-[200px] h-[200px] md:w-[400px] md:h-[400px] bg-yellow-500/20 blur-[80px] md:blur-[120px] rounded-full pointer-events-none animate-breathe" style={{ animationDelay: '4s' }} />

      {/* Interactive Particles */}
      <ParticlesBackground />

      <div className="max-w-7xl mx-auto w-full h-full relative z-10 flex flex-col px-4 py-2 md:py-4">
        {/* Header */}
        <div className="text-center mb-1 md:mb-2 flex-shrink-0 animate-fade-in-up">
          <div className="relative h-[120px] md:h-[140px] mb-0 flex items-center justify-center">
            {/* Text Version */}
            <h1
              className={`absolute transition-all duration-1000 transform ${
                !showLogo ? 'opacity-100 scale-100 blur-0 translate-y-0' : 'opacity-0 scale-90 blur-sm translate-y-4'
              } text-yellow-500 text-4xl md:text-6xl font-black tracking-tighter drop-shadow-2xl`}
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
                width={300}
                height={300}
                className="w-32 h-32 md:w-36 md:h-36 object-contain drop-shadow-2xl"
              />
            </div>
          </div>

          <h2 className="-mt-4 md:-mt-6 text-xl md:text-3xl font-bold mb-1 md:mb-2 text-gray-200">
            Choose Your{' '}
            <span className="text-yellow-500">Trading Plan</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-tight mb-1">
            Unlock the power of AI-driven trading with our flexible pricing options
          </p>
        </div>

        {/* Pricing Card */}
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="max-w-lg w-full relative">
            <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-8 shadow-2xl shadow-yellow-500/30 relative z-10">
              {/* Card Header */}
              <div className="text-center mb-4">
                <h3 className="text-2xl font-bold text-white mb-1">Master Plan</h3>
                <p className="text-gray-400 text-sm">All Quossi tools. One plan.</p>
              </div>

              {/* Price */}
              <div className="text-center mb-4">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-black text-white">$49</span>
                  <span className="text-gray-400 text-sm">/month</span>
                </div>
              </div>

              {/* Features */}
              <div className="mb-4">
                <p className="text-xs font-semibold mb-2 text-gray-300">What's included:</p>
                <ul className="space-y-1.5">
                  <li className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span className="text-xs text-gray-300">Full access to Automation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span className="text-xs text-gray-300">Full access to live co-pilot</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span className="text-xs text-gray-300">Full access to Backtest wizard</span>
                  </li>
                </ul>
              </div>

              {/* Button */}
              <Link href="/trade-auto" className="w-full">
                <button className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-2.5 rounded-lg transition-all transform active:scale-[0.98] hover:shadow-lg hover:shadow-yellow-500/20 text-sm">
                  Start 14 days free trial
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
