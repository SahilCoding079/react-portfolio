import React from "react";
import { motion } from "motion/react";
import { fadeIn } from "../../framerMotion/variants";
const SingleExperience = ({ experience }) => {
  return (
    <>
      <motion.main
        variants={fadeIn("right", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0 }}
      >
        <div className="border-2 border-dashed border-orange md:h-[350px] md:w-[240px] mt-12 rounded-2xl p-4 sm:h-auto sm:w-full">
          <p className="text-cyan font-bold">{experience.job}</p>
          <p className="text-orange">{experience.company}</p>
          <p className="text-lightGrey">{experience.date}</p>
          <ul className="list-disc mt-4 pl-4 text-white">
            {experience.responsibilities.map((resp, index) => {
              return <li key={index}>{resp}</li>;
            })}
          </ul>
        </div>
      </motion.main>
    </>
  );
};

export default SingleExperience;
