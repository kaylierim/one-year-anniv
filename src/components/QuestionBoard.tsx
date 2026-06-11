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
    <div>
      <motion.h1 className="text-5xl flex justify-center mb-6">
        {difficulty}
      </motion.h1>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="grid grid-cols-2 gap-2"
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
