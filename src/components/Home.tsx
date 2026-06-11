import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import cover from "../assets/cover.jpg";
import pixelHeart from "../assets/pixel-heart.png";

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

export default function Home({ onStart }: { onStart: () => void }) {
  return (
    <motion.div
      className="flex flex-col justify-center items-center min-h-screen"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      <motion.h1 className="text-6xl mb-10" variants={item}>
        Happy one year anniversary!
      </motion.h1>
      <div className="grid grid-cols-2 mb-6">
        <div className="flex justify-end mr-6">
          <motion.img
            src={cover}
            className="h-125 border-4 border-[#50b4ae]"
            variants={item}
          />
        </div>
        <motion.div
          className="h-full flex flex-col justify-center gap-4"
          animate={{ y: 15 }}
          transition={{
            repeat: Infinity,
            duration: 1,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        >
          <motion.p className="text-3xl" variants={item}>
            Name: William Wonjune Miller
          </motion.p>
          <motion.p className="text-3xl" variants={item}>
            Level: 365 days
          </motion.p>
          <motion.p className="text-3xl" variants={item}>
            Legos?: Obsessed
          </motion.p>
          <motion.p className="text-3xl" variants={item}>
            Cooking: Asked if he could put the pasta in when the water was still
            simmering
          </motion.p>
          <motion.p className="text-3xl" variants={item}>
            Sweetness: Sweetheart
          </motion.p>
          <motion.p className="text-3xl" variants={item}>
            How much Kaylie misses you:
            1,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000
          </motion.p>
          <motion.p
            className="text-3xl border-2 border-b-0 border-x-0 border-[#9fd4cf] w-fit pr-6 pt-2"
            variants={item}
          >
            Status: Cutie Goofy Boyfriend
          </motion.p>
        </motion.div>
      </div>
      <motion.button
        className="bg-[#0d6f79] px-8 py-2 rounded-4xl cursor-pointer"
        onClick={onStart}
      >
        Start
      </motion.button>
      <motion.img
        src={pixelHeart}
        className="absolute bottom-1/4 left-8"
        animate={{ y: 25 }}
        transition={{
          repeat: Infinity,
          duration: 1,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
      ></motion.img>
      <motion.img
        src={pixelHeart}
        className="absolute top-1/3 left-44"
        animate={{ y: 25 }}
        transition={{
          repeat: Infinity,
          duration: 2,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
      ></motion.img>
      <motion.img
        src={pixelHeart}
        className="absolute top-1/3 right-44"
        animate={{ y: -25 }}
        transition={{
          repeat: Infinity,
          duration: 1.2,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
      ></motion.img>
      <motion.img
        src={pixelHeart}
        className="absolute top-16 right-72"
        animate={{ y: -10 }}
        transition={{
          repeat: Infinity,
          duration: 1,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
      ></motion.img>
    </motion.div>
  );
}
