import React, { useState } from "react";
import { motion } from "framer-motion";

export type Card = {
  description: string;
  title: string;
  market: string;
  src: string;
  ctaText: string;
  ctaLink: string;
  questions: string[];
  coins: number;
  content: (card: Card, setActive: (active: Card | boolean | null) => void) => React.JSX.Element;
};

export const QuestionComponent = ({ card, setActive }: { card: Card, setActive: (active: Card | boolean | null) => void }) => {
  const [answers, setAnswers] = useState<string[]>(new Array(card.questions.length).fill(''));
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleAnswerChange = (value: string) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = value;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (answers[currentQuestionIndex].trim() !== '') {
      if (currentQuestionIndex < card.questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        setSubmitted(true);
      }
    }
  };

  if (submitted) {
    return (
      <motion.div className="w-full text-center">
        <motion.h4
          className="text-2xl font-bold text-yellow-400 mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Congratulations!
        </motion.h4>
        <motion.button
          className="px-6 py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          onClick={() => setActive(null)}
        >
          Close
        </motion.button>
      </motion.div>
    );
  }

  const currentQuestion = card.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === card.questions.length - 1;

  return (
    <motion.div className="w-full">
      <motion.p
        className="text-sm text-neutral-600 dark:text-neutral-400 mb-4"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        Answer the questions to earn {card.coins} coins ({currentQuestionIndex + 1}/{card.questions.length}):
      </motion.p>
      <motion.div className="space-y-4">
        <motion.div
          key={currentQuestionIndex}
          className="flex flex-col"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          <label className="text-white text-sm mb-2">{currentQuestion}</label>
          <textarea
            className="w-full p-3 bg-gray-800 text-white rounded-lg border border-gray-600 focus:border-yellow-400 focus:outline-none resize-none"
            rows={4}
            value={answers[currentQuestionIndex]}
            onChange={(e) => handleAnswerChange(e.target.value)}
            placeholder="Your answer here..."
          />
        </motion.div>
      </motion.div>
      <motion.button
        className="mt-6 px-6 py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        onClick={handleNext}
        disabled={answers[currentQuestionIndex].trim() === ''}
      >
        {isLastQuestion ? 'Submit' : 'Next'}
      </motion.button>
    </motion.div>
  );
};
