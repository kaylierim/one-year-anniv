import { motion } from "framer-motion";
import type { Difficulty, Question } from "../data";
import QuestionView from "./QuestionView";

export default function QuestionBoard({
  difficulty,
  questions,
  solved,
  onSolve,
}: {
  difficulty: Difficulty;
  questions: Question[];
  solved: string[];
  onSolve: (q: Question) => void;
}) {
  return (
    <div className="flex flex-col items-center mb-18">
      <motion.h1 className="text-5xl flex justify-center mb-8">
        {`Difficulty: ${difficulty}`}
      </motion.h1>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className={
          difficulty === "Final"
            ? "flex justify-center"
            : "grid grid-cols-2 gap-4"
        }
      >
        {questions.map((q) => (
          <QuestionView
            key={q.id}
            question={q}
            solved={solved.includes(q.id)}
            onCorrect={() => onSolve(q)}
          />
        ))}
      </motion.div>
    </div>
  );
}
