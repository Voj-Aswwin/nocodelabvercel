export interface Course {
  id: string;
  title: string;
  icon: string;
  description: string;
  difficulty: string;
  cards: string;
}

export interface ConceptCard {
  type: "concept";
  title: string;
  text: string;
}

export interface QuizCard {
  type: "quiz";
  question: string;
  options: string[];
  answer: number;
}

export type Card = ConceptCard | QuizCard;

export interface CourseProgress {
  courseId: string;
  currentCardIndex: number;
  completedCards: number[];
  completed: boolean;
}

export interface UserStats {
  totalXP: number;
  streak: number;
  lastActiveDate: string;
  totalCardsCompleted: number;
  totalCoursesCompleted: number;
  achievements: string[];
  dailyGoal: number;
  dailyProgress: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
}
