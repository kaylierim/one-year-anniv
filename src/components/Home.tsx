import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import cover from "../assets/cover.jpg";
import { Link } from "react-router-dom";

const container: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Home() {
  return (
    <motion.div
      className="flex flex-col justify-center items-center min-h-screen"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      <motion.h1 className="text-6xl mb-5" variants={item}>
        Happy one year anniversary!
      </motion.h1>
      <div className="mb-4">
        <motion.img
          src={cover}
          className="h-125 mb-5 border-4 border-[#50b4ae]"
          variants={item}
        />
        <motion.p className="text-3xl" variants={item}>
          Name: William Wonjune Miller
        </motion.p>
        <motion.p className="text-3xl" variants={item}>
          Level: 365
        </motion.p>
      </div>
      <Link to="/start" className="bg-[#0d6f79] px-8 py-2 rounded-4xl">
        <h1>Start</h1>
      </Link>
    </motion.div>
  );
}
