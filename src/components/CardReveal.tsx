import { motion } from "framer-motion";
import { useEffect } from "react";
import type { Card } from "../data";

export default function CardReveal({
  card,
  onDone,
}: {
  card: Card;
  onDone: () => void;
}) {
  useEffect(() => {
    const t = setTimeout(onDone, 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div
      onClick={onDone}
      className="fixed inset-0 z-50 grid place-items-center bg-black/30"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="flex flex-col justify-center w-72"
      >
        <img src={card.image} className="rounded-2xl" />
        {card.caption && <p className="p-3">{card.caption}</p>}
      </motion.div>
    </motion.div>
  );
}
