import { motion } from "framer-motion";
import pixelHeart from "../assets/pixel-heart.png";
import img1 from "../assets/hearts/img1.jpg";
import img2 from "../assets/hearts/img2.jpg";
import img3 from "../assets/hearts/img3.jpg";

export default function Letter() {
  return (
    <div className="pt-4 px-10 pb-8 flex flex-col items-center justify-center">
      <h1 className="text-2xl mb-10">
        I love the shade your face turns when you're red. I love the birth mark
        on your left eyelid. I love the birthmark on your right eyelid that you
        can barely see. I love your hands. I love holding them. I love your
        arms. I love your eyes. I love your gentleness. I love your mind. I love
        your thoughtfulness. I love your smile. I love your laugh. I love your
        laugh. I love your laugh.
      </h1>
      <p className="text-2xl mb-4">
        Dear my sweet boy, I cannot believe it has been one WHOLE year! Because
        of you, the past year has been so amazing and filled with good memories.
        You are so lovely to be around and I miss you so much. I am still so
        excited to call you at night and hear your voice. Your (really weird)
        would-you-rathers or odd dreams always make me wonder what is going on
        inside your mind but it's funny ig. I am always so amazed by your
        patience, generousity, and dedication. Thank you for letting me mooch
        off your Costco card, turning off the fan at night, filling up my
        waterbottle, listening to my days in detail, and letting me cry on your
        shoulder. I can't wait to see you soon!! YAY!!
      </p>
      <p>Don't. Give up.</p>
      <p className="text-2xl mt-4 mb-6">Love, Kaylie &lt;3</p>
      <div className="flex gap-4">
        <motion.img
          src={pixelHeart}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="hover:scale-125 transition-transform"
        />
        <motion.img
          src={pixelHeart}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="hover:scale-125 transition-transform"
        />
        <motion.img
          src={pixelHeart}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="hover:scale-125 transition-transform"
        />
        <motion.img
          src={pixelHeart}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="hover:scale-125 transition-transform"
        />
        <a
          href={img1}
          download={`img1.jpg`}
          className="hover:scale-125 transition-transform cursor-default"
        >
          <motion.img
            src={pixelHeart}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </a>
        <motion.img
          src={pixelHeart}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="hover:scale-125 transition-transform"
        />
        <motion.img
          src={pixelHeart}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="hover:scale-125 transition-transform"
        />
        <motion.img
          src={pixelHeart}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="hover:scale-125 transition-transform"
        />
        <motion.img
          src={pixelHeart}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="hover:scale-125 transition-transform"
        />
        <motion.img
          src={pixelHeart}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="hover:scale-125 transition-transform"
        />
        <a
          href={img2}
          download={`img2.jpg`}
          className="hover:scale-125 transition-transform cursor-default"
        >
          <motion.img
            src={pixelHeart}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </a>
        <motion.img
          src={pixelHeart}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="hover:scale-125 transition-transform"
        />
        <motion.img
          src={pixelHeart}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="hover:scale-125 transition-transform"
        />
        <a
          href={img3}
          download={`img3.jpg`}
          className="hover:scale-125 transition-transform cursor-default"
        >
          <motion.img
            src={pixelHeart}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </a>
        <motion.img
          src={pixelHeart}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="hover:scale-125 transition-transform"
        />
        <motion.img
          src={pixelHeart}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="hover:scale-125 transition-transform"
        />
        <motion.img
          src={pixelHeart}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="hover:scale-125 transition-transform"
        />
        <motion.img
          src={pixelHeart}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="hover:scale-125 transition-transform"
        />
      </div>
    </div>
  );
}
