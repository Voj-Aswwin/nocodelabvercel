"use client";

import { QuizCard as QuizCardType } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { playSound } from "@/lib/sounds";
import Mascot from "./Mascot";

interface QuizCardProps {
  card: QuizCardType;
  onAnswer: (correct: boolean) => void;
}

export default function QuizCard({ card, onAnswer }: QuizCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (index: number) => {
    if (showResult) return;
    
    setSelectedAnswer(index);
    setShowResult(true);
    
    const isCorrect = index === card.answer;
    
    if (isCorrect) {
      playSound("correct");
    } else {
      playSound("incorrect");
    }
    
    setTimeout(() => {
      onAnswer(isCorrect);
    }, isCorrect ? 1500 : 2500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, type: "spring" }}
      className="flex h-full flex-col items-center justify-center p-8 md:p-12"
    >
      {/* Mascot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
        className="mb-6"
      >
        <Mascot size="medium" expression={showResult && selectedAnswer === card.answer ? "celebrating" : "thinking"} />
      </motion.div>
      
      {/* Question */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-10 text-center text-2xl font-bold text-gray-800 dark:text-gray-100 md:text-3xl"
        style={{ fontFamily: "var(--font-nunito)" }}
      >
        {card.question}
      </motion.h2>

      {/* Options */}
      <div className="w-full max-w-2xl space-y-4">
        <AnimatePresence>
          {card.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === card.answer;
            const showCorrect = showResult && isCorrect;
            const showIncorrect = showResult && isSelected && !isCorrect;

            return (
              <motion.button
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1, type: "spring" }}
                whileHover={!showResult ? { scale: 1.02, x: 5 } : {}}
                whileTap={!showResult ? { scale: 0.98 } : {}}
                onClick={() => handleSelect(index)}
                disabled={showResult}
                className={`w-full rounded-2xl p-5 text-left text-lg font-semibold transition-all shadow-lg ${
                  showCorrect
                    ? "bg-gradient-to-r from-green-400 to-green-500 text-white shadow-green-300"
                    : showIncorrect
                    ? "bg-gradient-to-r from-red-400 to-red-500 text-white shadow-red-300"
                    : isSelected
                    ? "bg-gradient-to-r from-blue-200 to-purple-200 text-gray-800 dark:from-blue-900/50 dark:to-purple-900/50 dark:text-gray-100"
                    : "bg-white text-gray-800 shadow-md hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:bg-gray-800 dark:text-gray-100 dark:hover:from-gray-700 dark:hover:to-gray-700"
                }`}
                style={{ fontFamily: "var(--font-nunito)" }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xl md:text-2xl">{option}</span>
                  {showCorrect && (
                    <motion.span
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      className="text-3xl"
                    >
                      ✓
                    </motion.span>
                  )}
                  {showIncorrect && (
                    <motion.span
                      initial={{ scale: 0, rotate: 180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      className="text-3xl"
                    >
                      ✗
                    </motion.span>
                  )}
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Result Message */}
      {showResult && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="mt-8 text-center"
        >
          <motion.p
            className={`text-2xl font-bold md:text-3xl ${
              selectedAnswer === card.answer
                ? "text-green-600 dark:text-green-400"
                : "text-red-600 dark:text-red-400"
            }`}
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            {selectedAnswer === card.answer ? "🎉 Correct! Great job!" : "Not quite, but keep learning! 💪"}
          </motion.p>
          {selectedAnswer !== card.answer && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-3 text-lg text-gray-600 dark:text-gray-400"
            >
              The correct answer is highlighted above
            </motion.p>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
