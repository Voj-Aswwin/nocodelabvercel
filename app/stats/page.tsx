"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import StatsDashboard from "@/components/StatsDashboard";
import Mascot from "@/components/Mascot";

export default function StatsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <Link href="/">
          <motion.button
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            className="mb-8 flex items-center gap-2 text-lg font-semibold text-gray-700 transition-colors hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            ← Back to Home
          </motion.button>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="mb-4 flex justify-center"
          >
            <Mascot size="large" expression="excited" />
          </motion.div>
          <h1
            className="mb-4 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-5xl font-extrabold text-transparent md:text-6xl"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Your Learning Stats
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Track your progress and achievements
          </p>
        </motion.div>

        <StatsDashboard />
      </div>
    </div>
  );
}

