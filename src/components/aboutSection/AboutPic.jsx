import React from "react";
import { motion } from "motion/react";
import { fadeIn } from "../../framerMotion/variants";
const AboutPic = () => {
  return (
    <motion.main
      variants={fadeIn("left", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0 }}
      className="h-[500px] w-[300px] relative"
    >
      <div className="h-[500px] w-[300px] absolute overflow-hidden">
        <img
          src="/aboutMe.jpeg"
          alt="About Me"
          className="h-full w-auto object-cover rounded-[60px]"
        />
      </div>
      <div className="absolute bg-orange h-[500px] w-[250px] bottom-[-30px] left-[-30px] -z-10 rounded-tl-[20px] rounded-bl-[90px] rounded-tr-[120px] rounded-br-[20px]"></div>
    </motion.main>
  );
};

export default AboutPic;
