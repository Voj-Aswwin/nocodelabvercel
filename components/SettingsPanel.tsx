"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [theme, setTheme] = useState<"light" | "dark" | "auto">("auto");

  useEffect(() => {
    const savedSound = localStorage.getItem("bytelearn-sound");
    const savedTheme = localStorage.getItem("bytelearn-theme");
    
    if (savedSound !== null) {
      setSoundEnabled(savedSound === "true");
    }
    if (savedTheme) {
      setTheme(savedTheme as "light" | "dark" | "auto");
    }
  }, []);

  const handleSoundToggle = (enabled: boolean) => {
    setSoundEnabled(enabled);
    localStorage.setItem("bytelearn-sound", enabled.toString());
  };

  const handleThemeChange = (newTheme: "light" | "dark" | "auto") => {
    setTheme(newTheme);
    localStorage.setItem("bytelearn-theme", newTheme);
    
    if (newTheme === "light") {
      document.documentElement.classList.remove("dark");
    } else if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      // Auto - respect system preference
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (prefersDark) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-white shadow-2xl dark:bg-gray-800"
          >
            <div className="flex h-full flex-col p-6">
              {/* Header */}
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100" style={{ fontFamily: "var(--font-nunito)" }}>
                  Settings
                </h2>
                <button
                  onClick={onClose}
                  className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <span className="text-2xl">✕</span>
                </button>
              </div>

              {/* Sound Settings */}
              <div className="mb-6">
                <h3 className="mb-4 text-xl font-semibold text-gray-800 dark:text-gray-100" style={{ fontFamily: "var(--font-nunito)" }}>
                  Sound Effects
                </h3>
                <div className="flex items-center justify-between rounded-xl bg-gray-100 p-4 dark:bg-gray-700">
                  <span className="text-lg text-gray-700 dark:text-gray-300">Enable sounds</span>
                  <button
                    onClick={() => handleSoundToggle(!soundEnabled)}
                    className={`relative h-8 w-14 rounded-full transition-colors ${
                      soundEnabled ? "bg-green-500" : "bg-gray-300"
                    }`}
                  >
                    <motion.div
                      animate={{ x: soundEnabled ? 24 : 4 }}
                      className="absolute top-1 h-6 w-6 rounded-full bg-white shadow-md"
                    />
                  </button>
                </div>
              </div>

              {/* Theme Settings */}
              <div className="mb-6">
                <h3 className="mb-4 text-xl font-semibold text-gray-800 dark:text-gray-100" style={{ fontFamily: "var(--font-nunito)" }}>
                  Theme
                </h3>
                <div className="space-y-2">
                  {(["light", "dark", "auto"] as const).map((option) => (
                    <button
                      key={option}
                      onClick={() => handleThemeChange(option)}
                      className={`w-full rounded-xl p-4 text-left transition-all ${
                        theme === option
                          ? "bg-gradient-to-r from-green-400 to-blue-500 text-white"
                          : "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                      }`}
                    >
                      <span className="text-lg font-semibold capitalize" style={{ fontFamily: "var(--font-nunito)" }}>
                        {option === "auto" ? "🌓 Auto (System)" : option === "light" ? "☀️ Light" : "🌙 Dark"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Stats Reset */}
              <div className="mt-auto">
                <button
                  onClick={() => {
                    if (confirm("Are you sure you want to reset all progress? This cannot be undone.")) {
                      localStorage.clear();
                      window.location.reload();
                    }
                  }}
                  className="w-full rounded-xl bg-red-500 p-4 text-lg font-semibold text-white transition-all hover:bg-red-600"
                  style={{ fontFamily: "var(--font-nunito)" }}
                >
                  Reset All Progress
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

