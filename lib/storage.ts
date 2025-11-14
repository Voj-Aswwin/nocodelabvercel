import { CourseProgress } from "@/types";

const STORAGE_KEY = "bytelearn-progress";

export function getProgress(courseId: string): CourseProgress | null {
  if (typeof window === "undefined") return null;
  
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  
  const allProgress: Record<string, CourseProgress> = JSON.parse(stored);
  return allProgress[courseId] || null;
}

export function saveProgress(courseId: string, progress: CourseProgress): void {
  if (typeof window === "undefined") return;
  
  const stored = localStorage.getItem(STORAGE_KEY);
  const allProgress: Record<string, CourseProgress> = stored 
    ? JSON.parse(stored) 
    : {};
  
  allProgress[courseId] = progress;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(allProgress));
}

export function updateCardProgress(
  courseId: string,
  cardIndex: number,
  totalCards: number
): CourseProgress {
  const existing = getProgress(courseId);
  const completedCards = existing?.completedCards || [];
  
  if (!completedCards.includes(cardIndex)) {
    completedCards.push(cardIndex);
  }
  
  const progress: CourseProgress = {
    courseId,
    currentCardIndex: cardIndex + 1,
    completedCards,
    completed: completedCards.length === totalCards,
  };
  
  saveProgress(courseId, progress);
  return progress;
}

export function getAllProgress(): Record<string, CourseProgress> {
  if (typeof window === "undefined") return {};
  
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : {};
}

