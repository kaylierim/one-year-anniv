import card1 from "../src/assets/cards/card.png";
import card2 from "../src/assets/cards/cute.png";
import card3 from "../src/assets/cards/sleepy.jpeg";
import card4 from "../src/assets/cards/cute-laundry.png";
import card5 from "../src/assets/cards/sleepy2.png";
import card6 from "../src/assets/cards/glasses.png";
import card7 from "../src/assets/cards/huh.png";
import card8 from "../src/assets/cards/stand.png";
import card9 from "../src/assets/cards/what.png";
export type Difficulty = "Easy" | "Medium" | "Final";

type Phase = "cover" | "playing" | "victory";

export interface GameState {
  phase: Phase;
  difficulty: Difficulty;
  solved: string[];
  collected: Card[];
  justCollected: Card | null;
  cheer: Difficulty | null;
}

export type Action =
  | { type: "START" }
  | { type: "SOLVE"; question: Question }
  | { type: "CLEAR_REVEAL" }
  | { type: "ADVANCE" };

export const order: Difficulty[] = ["Easy", "Medium", "Final"];

export interface Card {
  id: string;
  image: string;
  caption?: string;
}

export interface Question {
  id: string;
  prompt: string;
  answer: string;
  card?: Card;
}

export const QUESTIONS: Record<Difficulty, Question[]> = {
  Easy: [
    {
      id: "major",
      prompt: "What did I study at Northeastern?",
      answer: "Computer science",
      card: {
        id: "c1",
        image: card1,
        caption: "What are you holding in your mouth",
      },
    },
    {
      id: "minor",
      prompt: "What was my minor at Northeastern?",
      answer: "French",
      card: {
        id: "c2",
        image: card2,
        caption: "I thought you looked cute at this upper angle",
      },
    },
    {
      id: "firstDateLocation",
      prompt: "Where did we have our first date?",
      answer: "Prudential Center",
      card: { id: "c3", image: card3, caption: "Zzzzzz" },
    },
    {
      id: "birthday",
      prompt: "When is my birthday? (MM/DD/YYYY)",
      answer: "12/02/2003",
      card: { id: "c4", image: card4, caption: "UGH I could just eat you" },
    },
    {
      id: "cuisine",
      prompt: "What is my favorite cuisine?",
      answer: "Korean",
      card: { id: "c5", image: card5, caption: "Nothing fts <3" },
    },
    {
      id: "restaurant",
      prompt: "What is my favorite restaurant?",
      answer: "BCD",
      card: { id: "c6", image: card6, caption: "CUTIEEEEE" },
    },
  ],
  Medium: [
    {
      id: "jacob",
      prompt: "How old is Jacob?",
      answer: "17",
      card: { id: "c7", image: card7, caption: "Holy posture" },
    },
    {
      id: "korean",
      prompt: "What is my Korean name (romantized)?",
      answer: "sora",
      card: { id: "c8", image: card8, caption: "Fire angle" },
    },
    {
      id: "firstDateDate",
      prompt: "When did we have our first date? (MM/DD/YYYY)",
      answer: "04/12/2025",
      card: { id: "c9", image: card9, caption: "???" },
    },
  ],
  Final: [
    {
      id: "final",
      prompt: "What month did I say I love you? (MM/YYYY)",
      answer: "11/2025",
    },
  ],
};
