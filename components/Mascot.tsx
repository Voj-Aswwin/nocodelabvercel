"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface MascotProps {
  size?: "small" | "medium" | "large";
  animated?: boolean;
  expression?: "happy" | "excited" | "thinking" | "celebrating";
}

export default function Mascot({
  size = "medium",
  animated = true,
  expression = "happy",
}: MascotProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (animated) {
      const interval = setInterval(() => {
        setIsAnimating(true);
        setTimeout(() => setIsAnimating(false), 1000);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [animated]);

  const sizeClasses = {
    small: "w-16 h-16",
    medium: "w-24 h-24",
    large: "w-32 h-32",
  };

  const eyeSize = {
    small: "w-2 h-2",
    medium: "w-3 h-3",
    large: "w-4 h-4",
  };

  return (
    <motion.div
      className={`relative ${sizeClasses[size]}`}
      animate={
        isAnimating && animated
          ? {
              y: [0, -10, 0],
              rotate: [0, 5, -5, 0],
            }
          : expression === "celebrating"
          ? {
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1],
            }
          : {}
      }
      transition={{
        duration: 0.6,
        ease: "easeInOut",
      }}
    >
      {/* Body - Owl-like character */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-green-400 via-green-500 to-green-600 shadow-lg">
        {/* Belly */}
        <div className="absolute left-1/2 top-1/2 h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/4 rounded-full bg-white/30"></div>
      </div>

      {/* Eyes */}
      <div className="absolute left-1/2 top-1/3 flex -translate-x-1/2 gap-3">
        <motion.div
          className={`${eyeSize[size]} rounded-full bg-white shadow-md`}
          animate={
            animated
              ? {
                  scale: [1, 1.2, 1],
                }
              : {}
          }
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 3,
          }}
        >
          <div className="h-full w-full rounded-full bg-black"></div>
        </motion.div>
        <motion.div
          className={`${eyeSize[size]} rounded-full bg-white shadow-md`}
          animate={
            animated
              ? {
                  scale: [1, 1.2, 1],
                }
              : {}
          }
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 3,
          }}
        >
          <div className="h-full w-full rounded-full bg-black"></div>
        </motion.div>
      </div>

      {/* Beak */}
      <div className="absolute left-1/2 top-1/2 h-3 w-4 -translate-x-1/2 rounded-b-full bg-orange-400"></div>

      {/* Wings */}
      <motion.div
        className="absolute left-2 top-1/2 h-8 w-6 rounded-full bg-green-600/50"
        animate={
          isAnimating && animated
            ? {
                rotate: [0, 15, 0],
              }
            : {}
        }
      ></motion.div>
      <motion.div
        className="absolute right-2 top-1/2 h-8 w-6 rounded-full bg-green-600/50"
        animate={
          isAnimating && animated
            ? {
                rotate: [0, -15, 0],
              }
            : {}
        }
      ></motion.div>

      {/* Expression overlay */}
      {expression === "excited" && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.2, 1] }}
          className="absolute -right-2 -top-2 text-2xl"
        >
          ✨
        </motion.div>
      )}
      {expression === "celebrating" && (
        <>
          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            className="absolute -left-2 -top-2 text-xl"
          >
            🎉
          </motion.div>
          <motion.div
            initial={{ scale: 0, rotate: 45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.1 }}
            className="absolute -right-2 -top-2 text-xl"
          >
            🎊
          </motion.div>
        </>
      )}
    </motion.div>
  );
}

