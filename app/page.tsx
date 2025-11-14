"use client";

import { useEffect, useState } from "react";
import { Course } from "@/types";
import CourseCard from "@/components/CourseCard";
import Mascot from "@/components/Mascot";
import StreakCounter from "@/components/StreakCounter";
import SettingsPanel from "@/components/SettingsPanel";
import { getStats } from "@/lib/stats";
import { motion } from "framer-motion";
import Link from "next/link";
import coursesData from "@/data/courses.json";

export default function Home() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [stats, setStats] = useState(getStats());

  useEffect(() => {
    setCourses(coursesData as Course[]);
    setStats(getStats());
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Top Bar */}
      <div className="container mx-auto px-4 pt-4">
        <div className="mb-4 flex items-center justify-between">
          <Link href="/stats">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 rounded-xl bg-white px-4 py-2 shadow-md hover:shadow-lg dark:bg-gray-800"
            >
              <span className="text-xl">📊</span>
              <span className="font-semibold text-gray-700 dark:text-gray-300" style={{ fontFamily: "var(--font-nunito)" }}>
                Stats
              </span>
            </motion.button>
          </Link>
          <motion.button
            whileHover={{ scale: 1.05, rotate: 15 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSettingsOpen(true)}
            className="rounded-xl bg-white p-3 shadow-md hover:shadow-lg dark:bg-gray-800"
          >
            <span className="text-2xl">⚙️</span>
          </motion.button>
        </div>
      </div>

      {/* Header with Mascot */}
      <div className="container mx-auto px-4 pt-4">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="mb-8 flex flex-col items-center justify-center text-center md:flex-row md:gap-8"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <Mascot size="large" expression="happy" />
          </motion.div>
          <div>
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-3 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-6xl font-extrabold text-transparent md:text-7xl"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              ByteLearn
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl font-semibold text-gray-700 dark:text-gray-200 md:text-3xl"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Learn No-Code Tools, One Byte at a Time! 🚀
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-3 text-lg text-gray-600 dark:text-gray-400"
            >
              Bite-sized lessons that make learning fun and engaging
            </motion.p>
          </div>
        </motion.div>

        {/* Streak Counter and Daily Goal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-8 flex flex-col items-center gap-4 md:flex-row md:justify-center"
        >
          <StreakCounter />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            className="rounded-2xl bg-gradient-to-r from-blue-400 to-purple-500 px-6 py-4 shadow-lg"
          >
            <div className="text-sm font-semibold text-white/90">Daily Goal</div>
            <div className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-nunito)" }}>
              {stats.dailyProgress} / {stats.dailyGoal} cards
            </div>
            <div className="mt-2 h-2 w-32 overflow-hidden rounded-full bg-white/30">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((stats.dailyProgress / stats.dailyGoal) * 100, 100)}%` }}
                transition={{ duration: 0.8 }}
                className="h-full bg-white"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Courses Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mb-8"
        >
          <h2
            className="mb-6 text-center text-3xl font-bold text-gray-800 dark:text-gray-100 md:text-4xl"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Choose Your Learning Path
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: 0.8 + index * 0.1,
                duration: 0.5,
                type: "spring",
                stiffness: 100,
              }}
            >
              <CourseCard course={course} />
            </motion.div>
          ))}
        </div>

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="mt-12 text-center"
        >
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Start learning today and unlock your no-code potential! 💪
          </p>
        </motion.div>
      </div>

      {/* Settings Panel */}
      <SettingsPanel isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}
