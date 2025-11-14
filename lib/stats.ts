import { UserStats, Achievement } from "@/types";

const STATS_KEY = "bytelearn-stats";
const ACHIEVEMENTS_KEY = "bytelearn-achievements";

const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first-card",
    name: "First Steps",
    description: "Complete your first card",
    icon: "🌱",
    unlocked: false,
  },
  {
    id: "first-course",
    name: "Course Master",
    description: "Complete your first course",
    icon: "🏆",
    unlocked: false,
  },
  {
    id: "streak-3",
    name: "On Fire",
    description: "Maintain a 3-day streak",
    icon: "🔥",
    unlocked: false,
  },
  {
    id: "streak-7",
    name: "Week Warrior",
    description: "Maintain a 7-day streak",
    icon: "💪",
    unlocked: false,
  },
  {
    id: "streak-30",
    name: "Monthly Master",
    description: "Maintain a 30-day streak",
    icon: "⭐",
    unlocked: false,
  },
  {
    id: "perfect-quiz",
    name: "Perfect Score",
    description: "Answer 5 quizzes correctly in a row",
    icon: "🎯",
    unlocked: false,
  },
  {
    id: "speed-learner",
    name: "Speed Learner",
    description: "Complete a course in one session",
    icon: "⚡",
    unlocked: false,
  },
  {
    id: "all-courses",
    name: "Grand Master",
    description: "Complete all courses",
    icon: "👑",
    unlocked: false,
  },
];

export function getStats(): UserStats {
  if (typeof window === "undefined") {
    return {
      totalXP: 0,
      streak: 0,
      lastActiveDate: "",
      totalCardsCompleted: 0,
      totalCoursesCompleted: 0,
      achievements: [],
      dailyGoal: 5,
      dailyProgress: 0,
    };
  }

  const stored = localStorage.getItem(STATS_KEY);
  if (!stored) {
    return {
      totalXP: 0,
      streak: 0,
      lastActiveDate: "",
      totalCardsCompleted: 0,
      totalCoursesCompleted: 0,
      achievements: [],
      dailyGoal: 5,
      dailyProgress: 0,
    };
  }

  return JSON.parse(stored);
}

export function updateStats(updates: Partial<UserStats>): UserStats {
  const current = getStats();
  const today = new Date().toDateString();
  
  // Update streak logic
  let newStreak = current.streak;
  if (current.lastActiveDate !== today) {
    const lastDate = current.lastActiveDate ? new Date(current.lastActiveDate) : null;
    const todayDate = new Date();
    
    if (lastDate) {
      const daysDiff = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
      if (daysDiff === 1) {
        // Consecutive day
        newStreak = current.streak + 1;
      } else if (daysDiff > 1) {
        // Streak broken
        newStreak = 1;
      }
      // If daysDiff === 0, same day, keep streak
    } else {
      // First time
      newStreak = 1;
    }
  }

  const updated: UserStats = {
    ...current,
    ...updates,
    streak: newStreak,
    lastActiveDate: today,
  };

  if (typeof window !== "undefined") {
    localStorage.setItem(STATS_KEY, JSON.stringify(updated));
  }

  return updated;
}

export function addXP(amount: number): UserStats {
  const current = getStats();
  return updateStats({
    totalXP: current.totalXP + amount,
    dailyProgress: current.dailyProgress + 1,
  });
}

export function getAchievements(): Achievement[] {
  if (typeof window === "undefined") return ACHIEVEMENTS;

  const stored = localStorage.getItem(ACHIEVEMENTS_KEY);
  const unlockedIds = stored ? JSON.parse(stored) : [];

  return ACHIEVEMENTS.map((achievement) => ({
    ...achievement,
    unlocked: unlockedIds.includes(achievement.id),
  }));
}

export function unlockAchievement(achievementId: string): void {
  if (typeof window === "undefined") return;

  const stored = localStorage.getItem(ACHIEVEMENTS_KEY);
  const unlockedIds = stored ? JSON.parse(stored) : [];

  if (!unlockedIds.includes(achievementId)) {
    unlockedIds.push(achievementId);
    localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(unlockedIds));
  }
}

export function checkAchievements(stats: UserStats, courseCompleted: boolean): void {
  // First card
  if (stats.totalCardsCompleted >= 1) {
    unlockAchievement("first-card");
  }

  // First course
  if (courseCompleted && stats.totalCoursesCompleted >= 1) {
    unlockAchievement("first-course");
  }

  // Streaks
  if (stats.streak >= 3) unlockAchievement("streak-3");
  if (stats.streak >= 7) unlockAchievement("streak-7");
  if (stats.streak >= 30) unlockAchievement("streak-30");

  // All courses (assuming 4 courses)
  if (stats.totalCoursesCompleted >= 4) {
    unlockAchievement("all-courses");
  }
}

