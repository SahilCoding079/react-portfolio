import React from "react";
import { PiHexagonThin } from "react-icons/pi";
import { motion } from "motion/react";
import { fadeIn } from "../../framerMotion/variants";
const HeroPic = () => {
  return (
    <>
      <motion.main 
      variants={fadeIn("left", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0 }}
      className="flex justify-center items-center h-full object-cover"
      >
        <img
          src="/myImg7.jpeg"
          alt="My Image"
          className="rounded-full max-h-[350px] w-auto"
        />
        <div className="absolute flex justify-center items-center -z-10 animate-pulse">
          <PiHexagonThin className="text-cyan min-h-[500px] md:h-[90%] sm:h-[120%] w-auto blur-md animate-[spin_20s_linear_infinite]" />
        </div>
      </motion.main>
    </>
  );
};

export default HeroPic;
