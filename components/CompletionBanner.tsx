"use client";

import { motion } from "framer-motion";
import Confetti from "react-confetti";
import { useEffect, useState } from "react";
import Link from "next/link";
import Mascot from "./Mascot";
import { getStats } from "@/lib/stats";

interface CompletionBannerProps {
  courseTitle: string;
  courseIcon: string;
}

export default function CompletionBanner({
  courseTitle,
  courseIcon,
}: CompletionBannerProps) {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [showConfetti, setShowConfetti] = useState(true);
  const [stats] = useState(getStats());

  useEffect(() => {
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {showConfetti && (
        <Confetti
          width={dimensions.width}
          height={dimensions.height}
          recycle={false}
          numberOfPieces={800}
          gravity={0.3}
        />
      )}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, type: "spring" }}
        className="flex flex-col items-center justify-center p-8 text-center md:p-12"
      >
        {/* Mascot Celebration */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="mb-8"
        >
          <Mascot size="large" expression="celebrating" />
        </motion.div>

        {/* Course Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          className="mb-6 text-9xl"
        >
          {courseIcon}
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-5xl font-extrabold text-transparent md:text-6xl"
          style={{ fontFamily: "var(--font-nunito)" }}
        >
          🎉 Congratulations! 🎉
        </motion.h1>

        {/* Message */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8 text-2xl text-gray-700 dark:text-gray-300 md:text-3xl"
          style={{ fontFamily: "var(--font-nunito)" }}
        >
          You've completed <span className="font-bold text-green-600 dark:text-green-400">{courseTitle}</span>!
        </motion.p>

        {/* XP and Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.6, type: "spring" }}
          className="mb-10 rounded-3xl bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 p-8 text-white shadow-2xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.2, 1] }}
            transition={{ delay: 0.8, type: "spring" }}
            className="text-5xl font-bold md:text-6xl"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            +60 XP
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-2 text-xl text-white/90"
          >
            Total: {stats.totalXP} XP
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-4 text-2xl md:text-3xl"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            🏆 Course Master Badge
          </motion.div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-2xl bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 px-12 py-5 text-2xl font-bold text-white shadow-xl transition-all hover:shadow-2xl"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Back to Courses →
            </motion.button>
          </Link>
        </motion.div>

        {/* Floating emojis */}
        {dimensions.width > 0 && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {["🎉", "🎊", "⭐", "🏆", "✨"].map((emoji, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 100, x: Math.random() * dimensions.width }}
                animate={{
                  opacity: [0, 1, 0],
                  y: -100,
                  x: Math.random() * dimensions.width,
                }}
                transition={{
                  delay: 1 + i * 0.2,
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 5,
                }}
                className="absolute text-4xl"
              >
                {emoji}
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </>
  );
}
