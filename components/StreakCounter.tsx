"use client";

import { motion } from "framer-motion";
import { getStats } from "@/lib/stats";
import { useEffect, useState } from "react";

export default function StreakCounter() {
  const [stats, setStats] = useState(getStats());

  useEffect(() => {
    setStats(getStats());
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-orange-400 to-red-500 px-6 py-4 shadow-lg"
    >
      <motion.div
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        className="text-3xl"
      >
        🔥
      </motion.div>
      <div>
        <div className="text-sm font-semibold text-white/90">Streak</div>
        <div className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-nunito)" }}>
          {stats.streak} {stats.streak === 1 ? "day" : "days"}
        </div>
      </div>
    </motion.div>
  );
}

