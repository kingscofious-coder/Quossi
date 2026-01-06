"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import ParticlesBackground from '../ParticlesBackground';
import { ChevronRight, CheckCircle, Target, Settings, DollarSign, Shield, XCircle, Play, Search, AlertTriangle } from 'lucide-react';

const steps = [
  {
    title: "Bias",
    icon: Target,
    description: "How do you decide the direction or idea you're looking for in a trade?",
    color: "from-black to-black",
    glow: "shadow-[0_0_60px_rgba(255,255,0,1)]",
    content: (data: any, setData: (data: any) => void) => (
      <div className="space-y-6">
        <p className="text-gray-300 mb-6">Describe your thought process in your own words.</p>
        <textarea
          value={data.bias || ''}
          onChange={(e) => setData({...data, bias: e.target.value})}
          placeholder="Explain how you decide the direction or idea you're looking for in a trade..."
          rows={6}
          className="w-full p-3 bg-gray-800 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none resize-none"
        />
      </div>
    ),
    validate: (data: any) => data.bias?.trim()
  },
  {
    title: "Analysis Part 1",
    icon: Search,
    description: "What do you wait for or study before price becomes interesting?",
    color: "from-black to-black",
    glow: "shadow-[0_0_60px_rgba(255,255,0,1)]",
    content: (data: any, setData: (data: any) => void) => (
      <div className="space-y-6">
        <p className="text-gray-300 mb-6">Explain what signals, conditions, or observations you look for first.</p>
        <textarea
          value={data.analysis1 || ''}
          onChange={(e) => setData({...data, analysis1: e.target.value})}
          placeholder="Describe what you wait for or study before price becomes interesting..."
          rows={6}
          className="w-full p-3 bg-gray-800 text-white rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none resize-none"
        />
      </div>
    ),
    validate: (data: any) => data.analysis1?.trim()
  },
  {
    title: "Analysis Part 2",
    icon: Settings,
    description: "What further refines or narrows your setup before you consider entering a trade?",
    color: "from-black to-black",
    glow: "shadow-[0_0_60px_rgba(255,255,0,1)]",
    content: (data: any, setData: (data: any) => void) => (
      <div className="space-y-6">
        <p className="text-gray-300 mb-6">Describe what further refines or narrows your setup.</p>
        <textarea
          value={data.analysis2 || ''}
          onChange={(e) => setData({...data, analysis2: e.target.value})}
          placeholder="Explain what further refines or narrows your setup before entering a trade..."
          rows={6}
          className="w-full p-3 bg-gray-800 text-white rounded-lg border border-gray-600 focus:border-purple-500 focus:outline-none resize-none"
        />
      </div>
    ),
    validate: (data: any) => data.analysis2?.trim()
  },
  {
    title: "Confirmation",
    icon: CheckCircle,
    description: "What specific market behavior confirms a valid entry for your trade?",
    color: "from-black to-black",
    glow: "shadow-[0_0_60px_rgba(255,255,0,1)]",
    content: (data: any, setData: (data: any) => void) => (
      <div className="space-y-6">
        <p className="text-gray-300 mb-6">Describe exactly what you look for.</p>
        <textarea
          value={data.confirmation || ''}
          onChange={(e) => setData({...data, confirmation: e.target.value})}
          placeholder="What specific market behavior confirms a valid entry for your trade?..."
          rows={6}
          className="w-full p-3 bg-gray-800 text-white rounded-lg border border-gray-600 focus:border-yellow-500 focus:outline-none resize-none"
        />
      </div>
    ),
    validate: (data: any) => data.confirmation?.trim()
  },
  {
    title: "Invalidation",
    icon: XCircle,
    description: "What market behavior would completely break your idea?",
    color: "from-black to-black",
    glow: "shadow-[0_0_60px_rgba(255,255,0,1)]",
    content: (data: any, setData: (data: any) => void) => (
      <div className="space-y-6">
        <p className="text-gray-300 mb-6">Describe what would make the setup no longer valid.</p>
        <textarea
          value={data.invalidation || ''}
          onChange={(e) => setData({...data, invalidation: e.target.value})}
          placeholder="What market behavior would completely break your idea?..."
          rows={6}
          className="w-full p-3 bg-gray-800 text-white rounded-lg border border-gray-600 focus:border-red-500 focus:outline-none resize-none"
        />
      </div>
    ),
    validate: (data: any) => data.invalidation?.trim()
  },
  {
    title: "Flexibility & Discretion",
    icon: AlertTriangle,
    description: "Which parts of this strategy are flexible or situational?",
    color: "from-black to-black",
    glow: "shadow-[0_0_60px_rgba(255,255,0,1)]",
    content: (data: any, setData: (data: any) => void) => (
      <div className="space-y-6">
        <p className="text-gray-300 mb-6">Explain when and why you might bend, skip, or adjust steps.</p>
        <textarea
          value={data.flexibility || ''}
          onChange={(e) => setData({...data, flexibility: e.target.value})}
          placeholder="Which parts of this strategy are flexible or situational?..."
          rows={6}
          className="w-full p-3 bg-gray-800 text-white rounded-lg border border-gray-600 focus:border-orange-500 focus:outline-none resize-none"
        />
      </div>
    ),
    validate: (data: any) => data.flexibility?.trim()
  },
  {
    title: "Risk Management",
    icon: Shield,
    description: "How do you manage risk in this strategy?",
    color: "from-black to-black",
    glow: "shadow-[0_0_60px_rgba(255,255,0,1)]",
    content: (data: any, setData: (data: any) => void) => (
      <div className="space-y-6">
        <p className="text-gray-300 mb-6">Describe your risk management approach.</p>
        <textarea
          value={data.riskManagement || ''}
          onChange={(e) => setData({...data, riskManagement: e.target.value})}
          placeholder="How do you manage risk in this strategy?..."
          rows={6}
          className="w-full p-3 bg-gray-800 text-white rounded-lg border border-gray-600 focus:border-cyan-500 focus:outline-none resize-none"
        />
      </div>
    ),
    validate: (data: any) => data.riskManagement?.trim()
  },
  {
    title: "No-Trade Conditions",
    icon: Play,
    description: "Are there times or conditions when you would never trade this strategy?",
    color: "from-black to-black",
    glow: "shadow-[0_0_60px_rgba(255,255,0,1)]",
    content: (data: any, setData: (data: any) => void) => (
      <div className="space-y-6">
        <p className="text-gray-300 mb-6">Examples include specific sessions, volatility levels, news events, or market environments.</p>
        <textarea
          value={data.noTradeConditions || ''}
          onChange={(e) => setData({...data, noTradeConditions: e.target.value})}
          placeholder="Are there times or conditions when you would never trade this strategy?..."
          rows={6}
          className="w-full p-3 bg-gray-800 text-white rounded-lg border border-gray-600 focus:border-indigo-500 focus:outline-none resize-none"
        />
      </div>
    ),
    validate: (data: any) => data.noTradeConditions?.trim()
  },

];

export default function ForexPage() {
  const router = useRouter();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [formData, setFormData] = useState<any>({});

  const handleNext = () => {
    if (steps[currentStepIndex].validate(formData)) {
      if (currentStepIndex < steps.length - 1) {
        setCurrentStepIndex(currentStepIndex + 1);
      }
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  const currentStep = steps[currentStepIndex];
  const IconComponent = currentStep.icon;
  const isLastStep = currentStepIndex === steps.length - 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white relative overflow-hidden">
      <ParticlesBackground />

      {/* Progress Bar */}
      <div className="relative z-10 pt-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm text-gray-400">Progress</span>
            <span className="text-sm text-yellow-400 font-semibold">{currentStepIndex + 1} of {steps.length}</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center py-12 px-4">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent mb-4 text-center"
        >
          Forex Trading Strategy
        </motion.h1>
        <motion.p
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-gray-300 mb-12 text-center max-w-2xl"
        >
          Configure your automated Forex trading system
        </motion.p>

        <div className="w-full max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStepIndex}
              initial={{ x: 300, opacity: 0, scale: 0.9 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              exit={{ x: -300, opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className={`bg-gradient-to-br ${currentStep.color} p-1 rounded-3xl shadow-2xl ${currentStep.glow}`}
            >
              <div className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                <div className="flex items-center mb-6">
                  <div className={`p-3 rounded-full bg-gradient-to-r ${currentStep.color} mr-4`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{currentStep.title}</h2>
                    <p className="text-sm text-gray-400">{currentStep.description}</p>
                  </div>
                </div>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  {currentStep.content(
                    formData,
                    setFormData
                  )}
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-center mt-10 space-x-4"
          >
            {!isLastStep && (
              <button
                onClick={handleNext}
                disabled={!steps[currentStepIndex].validate(formData)}
                className="px-12 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 disabled:from-gray-600 disabled:to-gray-700 text-black font-bold rounded-full text-xl transition-all disabled:shadow-none disabled:cursor-not-allowed transform hover:scale-105 disabled:hover:scale-100"
              >
                Next
                <ChevronRight className="w-6 h-6 inline ml-2" />
              </button>
            )}
            {isLastStep && (
              <button
                onClick={() => router.push('/backtesting')}
                className="px-12 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black font-bold rounded-full text-xl transition-all transform hover:scale-105"
              >
                Next
              </button>
            )}
            {currentStepIndex > 0 && (
              <button
                onClick={handleBack}
                className="px-8 py-4 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-full text-lg transition-all transform hover:scale-105"
              >
                Back
              </button>
            )}
            {!steps[currentStepIndex].validate(formData) && !isLastStep && (
              <p className="text-sm text-gray-500 mt-3">Please complete all required fields to continue</p>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
