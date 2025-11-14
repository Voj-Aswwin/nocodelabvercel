import cursorCards from "@/data/cursor-cards.json";
import glideCards from "@/data/glide-cards.json";
import windsurfCards from "@/data/windsurf-cards.json";
import designThinkingCards from "@/data/design-thinking-cards.json";
import { Card } from "@/types";

const cardMap: Record<string, Card[]> = {
  "cursor-cards.json": cursorCards as Card[],
  "glide-cards.json": glideCards as Card[],
  "windsurf-cards.json": windsurfCards as Card[],
  "design-thinking-cards.json": designThinkingCards as Card[],
};

export function getCardsForCourse(cardsFile: string): Card[] {
  return cardMap[cardsFile] || [];
}

