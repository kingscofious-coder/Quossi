"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import ParticlesBackground from '../ParticlesBackground';
import { ChevronRight, CheckCircle, Target, Search, Filter, Check, AlertTriangle, Settings, XCircle } from 'lucide-react';

const questions = [
  {
    title: "Bias",
    icon: Target,
    question: "How do you decide the direction or idea you're looking for in a trade? Describe your thought process in your own words.",
    color: "from-black to-black",
    glow: "shadow-[0_0_50px_rgba(59,130,246,0.8)]"
  },
  {
    title: "Analysis Part 1",
    icon: Search,
    question: "What do you wait for or study before price becomes interesting? Explain what signals, conditions, or observations you look for first.",
    color: "from-black to-black",
    glow: "shadow-[0_0_50px_rgba(59,130,246,0.8)]"
  },
  {
    title: "Analysis Part 2",
    icon: Filter,
    question: "What further refines or narrows your setup before you consider entering a trade?",
    color: "from-black to-black",
    glow: "shadow-[0_0_50px_rgba(59,130,246,0.8)]"
  },
  {
    title: "Confirmation",
    icon: Check,
    question: "What specific market behavior confirms a valid entry for your trade? Describe exactly what you look for.",
    color: "from-black to-black",
    glow: "shadow-[0_0_50px_rgba(59,130,246,0.8)]"
  },
  {
    title: "Invalidation",
    icon: AlertTriangle,
    question: "What market behavior would completely break your idea? Describe what would make the setup no longer valid.",
    color: "from-black to-black",
    glow: "shadow-[0_0_50px_rgba(59,130,246,0.8)]"
  },
  {
    title: "Flexibility & Discretion",
    icon: Settings,
    question: "Which parts of this strategy are flexible or situational? Explain when and why you might bend, skip, or adjust steps.",
    color: "from-black to-black",
    glow: "shadow-[0_0_50px_rgba(59,130,246,0.8)]"
  },
  {
    title: "No-Trade Conditions",
    icon: XCircle,
    question: "Are there times or conditions when you would never trade this strategy? Examples include specific sessions, volatility levels, news events, or market environments.",
    color: "from-black to-black",
    glow: "shadow-[0_0_50px_rgba(59,130,246,0.8)]"
  }
];

export default function MetalsPage() {
  const router = useRouter();
  const [answers, setAnswers] = useState<string[]>(new Array(questions.length).fill(''));
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [selectedMetals, setSelectedMetals] = useState<string[]>([]);

  const handleAnswerChange = (value: string) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = value;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (answers[currentQuestionIndex].trim() !== '') {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        setSubmitted(true);
      }
    }
  };

  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white relative overflow-hidden">
        <ParticlesBackground />
        <div className="relative z-10 flex flex-col items-center justify-center py-10 sm:py-20 px-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-left bg-gradient-to-r from-yellow-400/20 to-yellow-500/20 backdrop-blur-xl border border-yellow-400/30 rounded-3xl p-6 sm:p-12 max-w-4xl w-full mx-4"
          >
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent mb-6 sm:mb-8"
            >
              Trading Instruments
            </motion.h1>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="space-y-6 sm:space-y-8"
            >
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-yellow-400 mb-4">METALS</h2>
                <div className="ml-4 space-y-2">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedMetals.includes('XAUUSD')}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedMetals([...selectedMetals, 'XAUUSD']);
                        } else {
                          setSelectedMetals(selectedMetals.filter(m => m !== 'XAUUSD'));
                        }
                      }}
                      className="w-4 h-4 text-yellow-400 bg-gray-800 border-gray-600 rounded focus:ring-yellow-400 focus:ring-2"
                    />
                    <span className="text-gray-300">XAUUSD (Gold)</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedMetals.includes('XAGUSD')}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedMetals([...selectedMetals, 'XAGUSD']);
                        } else {
                          setSelectedMetals(selectedMetals.filter(m => m !== 'XAGUSD'));
                        }
                      }}
                      className="w-4 h-4 text-yellow-400 bg-gray-800 border-gray-600 rounded focus:ring-yellow-400 focus:ring-2"
                    />
                    <span className="text-gray-300">XAGUSD (Silver)</span>
                  </label>
                </div>
              </div>
            </motion.div>
            <div className="flex gap-4 justify-center mt-8">
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                onClick={() => {
                  setSubmitted(false);
                  setCurrentQuestionIndex(0);
                  setAnswers(new Array(questions.length).fill(''));
                }}
                className="px-6 sm:px-8 lg:px-10 py-3 sm:py-4 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-full text-base sm:text-lg transition-all hover:shadow-[0_0_50px_-10px_rgba(234,179,8,0.6)] transform hover:scale-105"
              >
                Start Over
              </motion.button>
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                onClick={() => router.push('/backtesting')}
                className="px-6 sm:px-8 lg:px-10 py-3 sm:py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black font-bold rounded-full text-base sm:text-lg transition-all hover:shadow-[0_0_50px_-10px_rgba(234,179,8,0.6)] transform hover:scale-105"
              >
                Next
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const IconComponent = currentQuestion.icon;
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white relative overflow-hidden">
      <ParticlesBackground />

      {/* Progress Bar */}
      <div className="relative z-10 pt-4 sm:pt-6 lg:pt-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-3 sm:mb-4">
            <span className="text-xs sm:text-sm text-gray-400">Progress</span>
            <span className="text-xs sm:text-sm text-yellow-400 font-semibold">{currentQuestionIndex + 1} of {questions.length}</span>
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

      <div className="relative z-10 flex flex-col items-center justify-center py-8 sm:py-10 lg:py-12 px-4">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent mb-3 sm:mb-4 text-center px-2"
        >
          Metals Trading Strategy
        </motion.h1>
        <motion.p
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-gray-300 mb-8 sm:mb-10 lg:mb-12 text-center max-w-2xl px-2"
        >
          Define your advanced trading strategy through thoughtful analysis
        </motion.p>

        <div className="w-full max-w-4xl px-2 sm:px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestionIndex}
              initial={{ x: 300, opacity: 0, scale: 0.9 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              exit={{ x: -300, opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className={`bg-gradient-to-br ${currentQuestion.color} p-1 rounded-2xl sm:rounded-3xl shadow-2xl ${currentQuestion.glow}`}
            >
              <div className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8">
                <div className="flex items-center mb-4 sm:mb-6">
                  <div className={`p-2 sm:p-3 rounded-full bg-gradient-to-r ${currentQuestion.color} mr-3 sm:mr-4`}>
                    <IconComponent className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-white">{currentQuestion.title}</h2>
                    <p className="text-xs sm:text-sm text-gray-400">Question {currentQuestionIndex + 1}</p>
                  </div>
                </div>

                <motion.label
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="block text-base sm:text-lg font-medium text-gray-200 mb-4 sm:mb-6 leading-relaxed"
                >
                  {currentQuestion.question}
                </motion.label>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  <textarea
                    className="w-full p-4 sm:p-6 bg-gradient-to-br from-gray-900/70 to-yellow-900/20 text-white rounded-xl border-2 border-yellow-400/50 focus:border-yellow-400 focus:outline-none resize-none transition-all duration-300 placeholder-yellow-200/70 text-base sm:text-lg leading-relaxed shadow-[0_0_20px_rgba(234,179,8,0.2)]"
                    rows={4}
                    value={answers[currentQuestionIndex]}
                    onChange={(e) => handleAnswerChange(e.target.value)}
                    placeholder="Share your detailed analysis and insights..."
                  />
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-center mt-6 sm:mt-8 lg:mt-10"
          >
            <button
              onClick={handleNext}
              disabled={answers[currentQuestionIndex].trim() === ''}
              className="group px-8 sm:px-10 lg:px-12 py-3 sm:py-4 lg:py-5 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 disabled:from-gray-600 disabled:to-gray-700 text-black font-bold rounded-full text-lg sm:text-xl transition-all duration-300 hover:shadow-[0_0_60px_-10px_rgba(234,179,8,0.7)] disabled:shadow-none disabled:cursor-not-allowed transform hover:scale-105 disabled:hover:scale-100 flex items-center justify-center mx-auto"
            >
              <span className="mr-2">{isLastQuestion ? 'Complete Strategy' : 'Next Question'}</span>
              <ChevronRight className={`w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:translate-x-1 ${isLastQuestion ? 'hidden' : ''}`} />
              <CheckCircle className={`w-5 h-5 sm:w-6 sm:h-6 ${isLastQuestion ? '' : 'hidden'}`} />
            </button>
            {answers[currentQuestionIndex].trim() === '' && (
              <p className="text-xs sm:text-sm text-gray-500 mt-2 sm:mt-3">Please provide an answer to continue</p>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
