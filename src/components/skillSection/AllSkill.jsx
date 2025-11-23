import React from "react";
import { FaHtml5 } from "react-icons/fa";
import { FaCss3 } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaReact } from "react-icons/fa";
import { FaAngular } from "react-icons/fa";
import { FaNodeJs } from "react-icons/fa";
import { DiMysql } from "react-icons/di";
import SingleSkill from "./SingleSkill";
import { motion } from "motion/react";
import { fadeIn } from "../../framerMotion/variants";

const AllSkill = () => {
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
        <div className="flex justify-center items-center gap-2 max-w-[1200px] mx-auto relative">
          {skills.map((skills, index) => {
            return (
              <motion.div
                variants={fadeIn("up", `0.${index}`)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0 }}
              >
                <SingleSkill
                  key={index}
                  skill={skills.skillName}
                  icon={<skills.skillIcon />}
                />
              </motion.div>
            );
          })}
        </div>
      </main>
    </>
  );
};

export default AllSkill;
