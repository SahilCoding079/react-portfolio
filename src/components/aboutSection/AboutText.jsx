import React from "react";
import { motion } from "motion/react";
import { fadeIn } from "../../framerMotion/variants";
const AboutText = () => {
  return (
    <motion.main
      variants={fadeIn("right", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0 }}
      className="flex flex-col md:items-start sm:items-center md:text-left sm:text-center gap-8"
    >
      <h1 className="text-cyan text-6xl">About Me</h1>
      <p className="text-white sm:text-sm md:text-lg">
        I'm Sahil Sinha, a passionate Front-End Web Developer dedicated to
        crafting clean, responsive, and user-friendly websites. With a strong
        foundation in HTML, CSS, JavaScript, and modern frameworks like React, I
        focus on turning ideas into interactive digital experiences. I enjoy
        solving UI/UX challenges and continuously learning to stay ahead in the
        ever-evolving web development landscape. Whether it's building
        pixel-perfect designs or optimizing performance, I strive to deliver
        high-quality code and seamless user experiences.
      </p>
      <button className="border border-orange rounded-full py-2 px-4 text-lg flex items-center justify-center hover:bg-orange hover:text-cyan transition-all duration-500 text-white">
        My Project
      </button>
    </motion.main>
  );
};

export default AboutText;
