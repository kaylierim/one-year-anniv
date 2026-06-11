import { motion } from "framer-motion";
import type { Card } from "../data";

export default function CardReward({
  card,
  onContinue,
}: {
  card: Card;
  onContinue: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 grid place-items-center bg-black/60"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        layoutId={card.id} // <- shared element
        initial={{ scale: 0.3, rotateY: 180, opacity: 0 }}
        animate={{ scale: 1, rotateY: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="rounded-2xl shadow-2xl overflow-hidden"
      >
        <img src={card.image} alt="" className="w-72" />
        {card.caption && <p className="p-3 text-center">{card.caption}</p>}
      </motion.div>

      <motion.button
        onClick={onContinue}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="absolute bottom-16 px-6 py-3 rounded-full bg-white"
      >
        Add to collection ✨
      </motion.button>
    </motion.div>
  );
}
