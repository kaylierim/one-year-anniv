import { motion } from "framer-motion";
import { useEffect } from "react";
import type { Difficulty } from "../data";

export default function Yay({
  difficulty,
  onDone,
}: {
  difficulty: Difficulty;
  onDone: () => void;
}) {
  const messages: Record<Difficulty, string> = {
    Easy: "LIGHTWORK NO REACTION",
    Medium: "Damn good job",
    Final: "COMPLETE --> LETTER UNLOCKED",
  };

  useEffect(() => {
    const t = setTimeout(onDone, 1600);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div
      onClick={onDone}
      className="fixed inset-0 z-50 grid place-items-center bg-black/50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.p
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="text-6xl font-semibold text-white text-center px-6"
      >
        {messages[difficulty]}
      </motion.p>
    </motion.div>
  );
}
