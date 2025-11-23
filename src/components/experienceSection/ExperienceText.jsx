import React from "react";
import { motion } from "motion/react";
import { fadeIn } from "../../framerMotion/variants";
const ExperienceText = () => {
  return (
    <>
      <motion.main
        variants={fadeIn("down", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0 }}
        className="flex flex-col items-center mt-[100px]"
      >
        <h2 className="text-6xl text-cyan mb-10">Experience</h2>
      </motion.main>
    </>
  );
};

export default ExperienceText;
