import React from "react";
import { motion } from "motion/react";
import { fadeIn } from "../../framerMotion/variants";
const ProjectText = () => {
  return (
    <>
      <motion.main
        variants={fadeIn("up", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0 }}
        className="flex flex-col items-center mt-[100px]"
      >
        <h2 className="text-6xl text-cyan mb-10">Projects</h2>
        <p className="text-white text-center text-lg">
          As a front-end developer, I build responsive, user-friendly interfaces
          using modern frameworks like React and Vue. My projects focus on
          performance, accessibility, and seamless user experiences across web
          and mobile platforms.
        </p>
      </motion.main>
    </>
  );
};

export default ProjectText;
