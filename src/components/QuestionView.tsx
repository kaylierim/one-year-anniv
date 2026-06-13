import { motion } from "framer-motion";
import { useState } from "react";
import type { Question } from "../data";

const normalize = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .replace(/[.,!?'"]/g, "")
    .replace(/\s+/g, " ");

export default function QuestionView({
  question,
  solved,
  onCorrect,
}: {
  question: Question;
  solved: boolean;
  onCorrect: () => void;
}) {
  const [value, setValue] = useState("");
  const [wrong, setWrong] = useState(false);

  const check = () => {
    const guess = normalize(value);
    const isRight = normalize(question.answer) === guess;

    if (isRight) {
      onCorrect();
    } else {
      setWrong(true);
      setTimeout(() => setWrong(false), 1000); // reset so it can shake again
    }
  };

  if (solved) {
    return (
      <motion.div layout className="rounded-2xl border p-6 text-center">
        <p className="opacity-60 line-through">{question.prompt}</p>
        <p className="mt-2 text-2xl">Collected!</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      className="max-w-md mx-auto text-center space-y-6"
    >
      <h2 className="text-2xl font-medium">{question.prompt}</h2>

      <motion.input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && check()}
        animate={wrong ? { x: [0, -8, 8, -6, 6, 0] } : { x: 0 }}
        transition={{ duration: 0.4 }}
        placeholder="answer"
        autoFocus
        className="w-full px-4 py-3 rounded-xl border text-center focus:outline-none"
      />

      {wrong && <p>Try again</p>}

      <button
        onClick={check}
        className="px-6 py-3 rounded-full bg-[#0d6f79] cursor-pointer"
      >
        Submit
      </button>
    </motion.div>
  );
}
