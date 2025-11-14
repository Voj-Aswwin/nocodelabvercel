"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = (current / total) * 100;

  return (
    <div className="w-full">
      <div className="mb-3 flex items-center justify-between text-lg font-bold text-gray-700 dark:text-gray-300 md:text-xl">
        <span style={{ fontFamily: "var(--font-nunito)" }}>Progress</span>
        <span className="text-2xl md:text-3xl" style={{ fontFamily: "var(--font-nunito)" }}>
          {current} / {total}
        </span>
      </div>
      <div className="h-5 overflow-hidden rounded-full bg-gray-200 shadow-inner dark:bg-gray-700 md:h-6">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 shadow-lg"
        />
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400"
      >
        {Math.round(percentage)}% Complete 🎯
      </motion.div>
    </div>
  );
}
