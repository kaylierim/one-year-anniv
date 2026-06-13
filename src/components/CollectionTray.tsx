import { AnimatePresence, motion } from "framer-motion";
import type { Card } from "../data";

export default function CollectionTray({ cards }: { cards: Card[] }) {
  return (
    <div className="flex gap-6 justify-center">
      <AnimatePresence mode="wait">
        {cards.map((c) => (
          <motion.div
            key={c.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            whileHover={{ scale: 1.2 }}
            className="relative group"
          >
            <img src={c.image} className="w-28 rounded-lg shadow min-h-max" />
            <div
              className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2
                           whitespace-nowrap rounded-lg bg-[#04454f]/80 px-3 py-1 text-sm text-[#9fd4cf]
                           opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            >
              <p>{c.caption}</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
