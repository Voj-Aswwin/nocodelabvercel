"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Course } from "@/types";
import { getProgress } from "@/lib/storage";
import { motion } from "framer-motion";
import Link from "next/link";
import Mascot from "@/components/Mascot";
import coursesData from "@/data/courses.json";

export default function CourseDetailPage() {
  const params = useParams();
  const courseId = params.id as string;
  const [course, setCourse] = useState<Course | null>(null);
  const [progress, setProgress] = useState(getProgress(courseId));

  useEffect(() => {
    const foundCourse = (coursesData as Course[]).find((c) => c.id === courseId);
    setCourse(foundCourse || null);
    setProgress(getProgress(courseId));
  }, [courseId]);

  if (!course) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
        <p className="text-2xl font-semibold text-gray-600 dark:text-gray-300">Course not found</p>
      </div>
    );
  }

  const progressPercent = progress
    ? (progress.completedCards.length / 15) * 100
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <Link href="/">
          <motion.button
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            className="mb-8 flex items-center gap-2 text-lg font-semibold text-gray-700 transition-colors hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            ← Back to Courses
          </motion.button>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="mx-auto max-w-3xl"
        >
          <div className="rounded-3xl bg-white p-8 shadow-2xl dark:bg-gray-800 md:p-12">
            {/* Header with Mascot */}
            <div className="mb-8 text-center">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="mb-6 flex justify-center"
              >
                <div className="relative">
                  <div className="text-8xl">{course.icon}</div>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="absolute -right-4 -top-4"
                  >
                    <Mascot size="small" expression="excited" />
                  </motion.div>
                </div>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-4 text-5xl font-extrabold text-gray-800 dark:text-gray-100 md:text-6xl"
                style={{ fontFamily: "var(--font-nunito)" }}
              >
                {course.title}
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-6 text-xl text-gray-600 dark:text-gray-300 md:text-2xl"
              >
                {course.description}
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="mb-8"
              >
                <span className="inline-block rounded-full bg-green-100 px-6 py-2 text-lg font-bold text-green-700 dark:bg-green-900/30 dark:text-green-400">
                  {course.difficulty}
                </span>
              </motion.div>
            </div>

            {/* Progress Section */}
            {progress && progress.completedCards.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mb-8 rounded-2xl bg-gradient-to-r from-green-50 to-blue-50 p-6 dark:from-gray-700/50 dark:to-gray-700/30"
              >
                <div className="mb-3 flex items-center justify-between text-lg font-bold text-gray-700 dark:text-gray-300">
                  <span style={{ fontFamily: "var(--font-nunito)" }}>Your Progress</span>
                  <span className="text-2xl" style={{ fontFamily: "var(--font-nunito)" }}>
                    {Math.round(progressPercent)}%
                  </span>
                </div>
                <div className="h-4 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-green-500 via-blue-500 to-purple-500"
                  />
                </div>
                <p className="mt-3 text-center text-base text-gray-600 dark:text-gray-400">
                  {progress.completedCards.length} of 15 cards completed 🎯
                </p>
              </motion.div>
            )}

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-center"
            >
              <Link href={`/course/${courseId}/learn`}>
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-2xl bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 px-12 py-5 text-2xl font-bold text-white shadow-xl transition-all hover:shadow-2xl"
                  style={{ fontFamily: "var(--font-nunito)" }}
                >
                  {progress && progress.completedCards.length > 0
                    ? "Continue Learning →"
                    : "Start Learning →"}
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
