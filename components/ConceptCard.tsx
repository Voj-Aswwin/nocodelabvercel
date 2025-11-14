"use client";

import { ConceptCard as ConceptCardType } from "@/types";
import { motion } from "framer-motion";
import Mascot from "./Mascot";

interface ConceptCardProps {
  card: ConceptCardType;
  index: number;
}

export default function ConceptCard({ card, index }: ConceptCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, type: "spring" }}
      className="flex h-full flex-col items-center justify-center p-8 text-center md:p-12"
    >
      {/* Mascot */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="mb-8"
      >
        <Mascot size="medium" expression="thinking" />
      </motion.div>

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-8 text-3xl font-bold text-gray-800 dark:text-gray-100 md:text-4xl"
        style={{ fontFamily: "var(--font-nunito)" }}
      >
        {card.title}
      </motion.h2>

      {/* Content */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="max-w-3xl text-xl leading-relaxed text-gray-700 dark:text-gray-300 md:text-2xl"
        style={{ fontFamily: "var(--font-inter)" }}
      >
        {card.text}
      </motion.p>

      {/* Decorative elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 flex gap-2 text-2xl"
      >
        <motion.span
          animate={{ rotate: [0, 10, -10, 0], y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0 }}
        >
          ✨
        </motion.span>
        <motion.span
          animate={{ rotate: [0, -10, 10, 0], y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
        >
          💡
        </motion.span>
        <motion.span
          animate={{ rotate: [0, 10, -10, 0], y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
        >
          🚀
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
