"use client";

import { Course } from "@/types";
import { getProgress } from "@/lib/storage";
import { motion } from "framer-motion";
import Link from "next/link";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const progress = getProgress(course.id);
  const progressPercent = progress
    ? (progress.completedCards.length / 15) * 100
    : 0;

  const gradientColors = {
    cursor: "from-blue-400 via-blue-500 to-blue-600",
    glide: "from-purple-400 via-purple-500 to-purple-600",
    windsurf: "from-cyan-400 via-cyan-500 to-cyan-600",
    "design-thinking": "from-orange-400 via-orange-500 to-orange-600",
  };

  const gradient = gradientColors[course.id as keyof typeof gradientColors] || "from-green-400 via-green-500 to-green-600";

  return (
    <Link href={`/course/${course.id}`}>
      <motion.div
        whileHover={{ scale: 1.03, y: -6 }}
        whileTap={{ scale: 0.97 }}
        className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-xl transition-all hover:shadow-2xl dark:bg-gray-800"
      >
        {/* Background gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-10 group-hover:opacity-20 transition-opacity`}></div>
        
        {/* Content */}
        <div className="relative z-10">
          {/* Icon */}
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="mb-4 inline-block text-6xl"
          >
            {course.icon}
          </motion.div>

          {/* Title */}
          <h3
            className="mb-2 text-3xl font-bold text-gray-800 dark:text-gray-100"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            {course.title}
          </h3>

          {/* Description */}
          <p className="mb-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
            {course.description}
          </p>

          {/* Difficulty Badge */}
          <div className="mb-4">
            <span className="inline-block rounded-full bg-green-100 px-4 py-1.5 text-sm font-semibold text-green-700 dark:bg-green-900/30 dark:text-green-400">
              {course.difficulty}
            </span>
          </div>

          {/* Progress Bar */}
          {progress && progress.completedCards.length > 0 && (
            <div className="mb-4">
              <div className="mb-2 flex items-center justify-between text-sm font-semibold text-gray-700 dark:text-gray-300">
                <span>Progress</span>
                <span>{Math.round(progressPercent)}%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`h-full bg-gradient-to-r ${gradient}`}
                />
              </div>
            </div>
          )}

          {/* CTA Button */}
          <motion.div
            whileHover={{ x: 5 }}
            className="mt-6"
          >
            <span
              className={`inline-flex items-center gap-2 text-lg font-bold ${
                progress && progress.completedCards.length > 0
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-green-600 dark:text-green-400"
              }`}
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              {progress && progress.completedCards.length > 0
                ? "Continue Learning →"
                : "Start Learning →"}
            </span>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br from-white/20 to-transparent blur-2xl"></div>
        <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-gradient-to-tr from-white/20 to-transparent blur-2xl"></div>
      </motion.div>
    </Link>
  );
}
