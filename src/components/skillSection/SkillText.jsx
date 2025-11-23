import React from "react";
import { motion } from "motion/react";
import { fadeIn } from "../../framerMotion/variants";
const SkillText = () => {
  return (
    <>
      <motion.main
        variants={fadeIn("down", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0 }}
      >
        <div className="flex flex-col items-center mt-[100px]">
          <h2 className="text-6xl text-cyan mb-10">My Skills</h2>
          <p className="text-white text-lg text-center">
            Creative and detail-oriented frontend developer skilled in HTML,
            CSS, JavaScript, and modern frameworks like React. Passionate about
            building responsive, user-friendly interfaces and optimizing
            performance. Experienced in cross-browser compatibility, UI/UX
            design, and turning complex ideas into clean, functional web
            experiences.
          </p>
        </div>
      </motion.main>
    </>
  );
};

export default SkillText;
