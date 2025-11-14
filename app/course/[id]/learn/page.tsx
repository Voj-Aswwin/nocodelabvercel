"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, Course } from "@/types";
import { getProgress, updateCardProgress, getAllProgress } from "@/lib/storage";
import { addXP, updateStats, checkAchievements, getStats } from "@/lib/stats";
import { motion, AnimatePresence } from "framer-motion";
import ConceptCard from "@/components/ConceptCard";
import QuizCard from "@/components/QuizCard";
import ProgressBar from "@/components/ProgressBar";
import CompletionBanner from "@/components/CompletionBanner";
import SwipeableCard from "@/components/SwipeableCard";
import Mascot from "@/components/Mascot";
import { playSound } from "@/lib/sounds";
import { getCardsForCourse } from "@/lib/cards";
import coursesData from "@/data/courses.json";

export default function LearnPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;
  const [course, setCourse] = useState<Course | null>(null);
  const [cards, setCards] = useState<Card[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const foundCourse = (coursesData as Course[]).find((c) => c.id === courseId);
    if (!foundCourse) return;

    setCourse(foundCourse);

    // Load cards based on course
    const loadedCards = getCardsForCourse(foundCourse.cards);
    setCards(loadedCards);
    
    const progress = getProgress(courseId);
    if (progress && progress.currentCardIndex < loadedCards.length) {
      setCurrentIndex(progress.currentCardIndex);
    }
    if (progress?.completed) {
      setIsCompleted(true);
    }
  }, [courseId]);

  const handleNext = () => {
    // Mark current card as completed
    updateCardProgress(courseId, currentIndex, cards.length);
    
    // Update stats
    addXP(10); // 10 XP per card
    
    if (currentIndex < cards.length - 1) {
      playSound("click");
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
    } else {
      // Completed! Award bonus XP
      addXP(50); // Bonus 50 XP for completing course
      const allProgress = getAllProgress();
      const totalCards = Object.values(allProgress).reduce((sum, p) => sum + p.completedCards.length, 0);
      const totalCourses = Object.values(allProgress).filter(p => p.completed).length;
      
      const stats = updateStats({
        totalCardsCompleted: totalCards,
        totalCoursesCompleted: totalCourses,
      });
      
      checkAchievements(stats, true);
      setIsCompleted(true);
    }
  };

  const handleQuizAnswer = (correct: boolean) => {
    // Always advance after showing result, but mark progress only if correct
    setTimeout(() => {
      handleNext();
    }, correct ? 1500 : 2500); // Give more time if incorrect to see the correct answer
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      playSound("click");
      setCurrentIndex(currentIndex - 1);
    }
  };

  if (!course || cards.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
        <div className="text-center">
          <Mascot size="large" expression="thinking" />
          <p className="mt-4 text-2xl font-semibold text-gray-600 dark:text-gray-300">Loading...</p>
        </div>
      </div>
    );
  }

  if (isCompleted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <CompletionBanner courseTitle={course.title} courseIcon={course.icon} />
      </div>
    );
  }

  const currentCard = cards[currentIndex];
  const isQuiz = currentCard?.type === "quiz";
  const canGoBack = currentIndex > 0;

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="container mx-auto px-4 pt-6 md:pt-8">
        <div className="mb-4 flex items-center justify-between">
          <motion.button
            onClick={() => router.push(`/course/${courseId}`)}
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-lg font-semibold text-gray-700 transition-colors hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            ← Back
          </motion.button>
          <div className="flex items-center gap-3">
            <Mascot size="small" expression="happy" />
            <div className="text-lg font-bold text-gray-700 dark:text-gray-300" style={{ fontFamily: "var(--font-nunito)" }}>
              {course.title}
            </div>
          </div>
        </div>
        <ProgressBar current={currentIndex + 1} total={cards.length} />
      </div>

      {/* Card Content */}
      <div className="flex flex-1 items-center justify-center p-4 md:p-8">
        <AnimatePresence mode="wait">
          {currentCard && (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -100, scale: 0.95 }}
              transition={{ duration: 0.4, type: "spring" }}
              className="w-full max-w-4xl"
            >
              <SwipeableCard
                onSwipeLeft={!isQuiz ? handleNext : undefined}
                disabled={isQuiz}
              >
                <div className="min-h-[500px] rounded-3xl bg-white p-8 shadow-2xl dark:bg-gray-800 md:p-12">
                  {currentCard.type === "concept" ? (
                    <ConceptCard card={currentCard} index={currentIndex} />
                  ) : (
                    <QuizCard card={currentCard} onAnswer={handleQuizAnswer} />
                  )}
                </div>
              </SwipeableCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="container mx-auto px-4 pb-8">
        <div className="flex items-center justify-between">
          <motion.button
            onClick={handleBack}
            disabled={!canGoBack}
            whileHover={canGoBack ? { scale: 1.05, x: -5 } : {}}
            whileTap={canGoBack ? { scale: 0.95 } : {}}
            className={`rounded-2xl px-8 py-4 text-lg font-bold transition-all ${
              canGoBack
                ? "bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
                : "cursor-not-allowed bg-gray-100 text-gray-400 dark:bg-gray-800 dark:text-gray-600"
            }`}
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            ← Previous
          </motion.button>

          {!isQuiz && (
            <motion.button
              onClick={handleNext}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-2xl bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 px-10 py-4 text-xl font-bold text-white shadow-xl transition-all hover:shadow-2xl"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Next →
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}
