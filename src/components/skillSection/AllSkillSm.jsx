import React from "react";
import { FaHtml5 } from "react-icons/fa";
import { FaCss3 } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaReact } from "react-icons/fa";
import { FaAngular } from "react-icons/fa";
import { FaNodeJs } from "react-icons/fa";
import { DiMysql } from "react-icons/di";
import { motion } from "motion/react";
import { fadeIn } from "../../framerMotion/variants";

const AllSkillSm = () => {
  const skills = [
    {
      skillName: "HTML",
      skillIcon: FaHtml5,
    },
    {
      skillName: "CSS",
      skillIcon: FaCss3,
    },
    {
      skillName: "JavaScript",
      skillIcon: IoLogoJavascript,
    },
    {
      skillName: "Tailwind CSS",
      skillIcon: RiTailwindCssFill,
    },
    {
      skillName: "React JS",
      skillIcon: FaReact,
    },
    {
      skillName: "Angular",
      skillIcon: FaAngular,
    },
    {
      skillName: "Node JS",
      skillIcon: FaNodeJs,
    },
    {
      skillName: "MySQL",
      skillIcon: DiMysql,
    },
  ];
  return (
    <>
      <main>
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-12 my-12">
          {skills.map((skills, index) => {
            return (
              <motion.div
                variants={fadeIn("up", 0.2)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0 }}
                key={index}
                className="flex flex-col items-center"
              >
                <skills.skillIcon className="text-7xl text-orange" />
                <p className="text-white text-center mt-4">
                  {skills.skillName}
                </p>
              </motion.div>
            );
          })}
        </div>
      </main>
    </>
  );
};

export default AllSkillSm;
