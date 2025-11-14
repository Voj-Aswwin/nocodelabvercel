"use client";

import { motion } from "framer-motion";
import { getStats, getAchievements } from "@/lib/stats";
import { useEffect, useState } from "react";
import { UserStats, Achievement } from "@/types";

export default function StatsDashboard() {
  const [stats, setStats] = useState<UserStats>(getStats());
  const [achievements, setAchievements] = useState<Achievement[]>(getAchievements());

  useEffect(() => {
    setStats(getStats());
    setAchievements(getAchievements());
  }, []);

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const totalAchievements = achievements.length;

  return (
    <div className="space-y-6">
      {/* XP and Stats Cards */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-gradient-to-br from-purple-400 to-purple-600 p-6 text-white shadow-lg"
        >
          <div className="text-3xl mb-2">⭐</div>
          <div className="text-2xl font-bold" style={{ fontFamily: "var(--font-nunito)" }}>
            {stats.totalXP}
          </div>
          <div className="text-sm opacity-90">Total XP</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 p-6 text-white shadow-lg"
        >
          <div className="text-3xl mb-2">🔥</div>
          <div className="text-2xl font-bold" style={{ fontFamily: "var(--font-nunito)" }}>
            {stats.streak}
          </div>
          <div className="text-sm opacity-90">Day Streak</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 p-6 text-white shadow-lg"
        >
          <div className="text-3xl mb-2">📚</div>
          <div className="text-2xl font-bold" style={{ fontFamily: "var(--font-nunito)" }}>
            {stats.totalCardsCompleted}
          </div>
          <div className="text-sm opacity-90">Cards Done</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl bg-gradient-to-br from-green-400 to-green-600 p-6 text-white shadow-lg"
        >
          <div className="text-3xl mb-2">🏆</div>
          <div className="text-2xl font-bold" style={{ fontFamily: "var(--font-nunito)" }}>
            {stats.totalCoursesCompleted}
          </div>
          <div className="text-sm opacity-90">Courses Done</div>
        </motion.div>
      </div>

      {/* Daily Goal */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-2xl bg-white p-6 shadow-lg dark:bg-gray-800"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100" style={{ fontFamily: "var(--font-nunito)" }}>
            Daily Goal
          </h3>
          <span className="text-lg font-semibold text-gray-600 dark:text-gray-400">
            {stats.dailyProgress} / {stats.dailyGoal}
          </span>
        </div>
        <div className="h-4 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min((stats.dailyProgress / stats.dailyGoal) * 100, 100)}%` }}
            transition={{ duration: 0.8 }}
            className="h-full bg-gradient-to-r from-green-400 to-green-600"
          />
        </div>
        {stats.dailyProgress >= stats.dailyGoal && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-2 text-center text-sm font-semibold text-green-600 dark:text-green-400"
          >
            🎉 Daily goal achieved!
          </motion.p>
        )}
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="rounded-2xl bg-white p-6 shadow-lg dark:bg-gray-800"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100" style={{ fontFamily: "var(--font-nunito)" }}>
            Achievements
          </h3>
          <span className="text-lg font-semibold text-gray-600 dark:text-gray-400">
            {unlockedCount} / {totalAchievements}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + index * 0.05 }}
              className={`rounded-xl p-4 text-center transition-all ${
                achievement.unlocked
                  ? "bg-gradient-to-br from-yellow-400 to-orange-500 shadow-lg"
                  : "bg-gray-100 dark:bg-gray-700 opacity-50"
              }`}
            >
              <div className="text-4xl mb-2">{achievement.icon}</div>
              <div
                className={`text-sm font-bold ${
                  achievement.unlocked ? "text-white" : "text-gray-500 dark:text-gray-400"
                }`}
                style={{ fontFamily: "var(--font-nunito)" }}
              >
                {achievement.name}
              </div>
              {achievement.unlocked && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="mt-1 text-xs text-white/90"
                >
                  ✓ Unlocked
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

