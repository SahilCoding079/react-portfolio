import React from "react";
import { motion } from "motion/react";
import { fadeIn } from "../../framerMotion/variants";
const HeroText = () => {
  return (
    <main className="sm:text-center md:text-left flex flex-col justify-center gap-4 h-full">
      <motion.h2
        variants={fadeIn("down", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0 }}
        className="sm:text-xl lg:text-2xl uppercase text-cyan font-bold"
      >
        front end web developer
      </motion.h2>
      <motion.h1
        variants={fadeIn("right", 0.4)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0 }}
        className="sm:text-4xl md:text-[2.8rem] lg:text-6xl text-orange"
      >
        Sahil Sinha
      </motion.h1>
      <motion.p
        variants={fadeIn("up", 0.6)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0 }}
        className="text-white text-xl capitalize"
      >
        A passionate web developer
      </motion.p>
    </main>
  );
};

export default HeroText;
