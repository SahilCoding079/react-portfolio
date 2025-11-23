import React, { Fragment } from "react";
import SingleExperience from "./SingleExperience";
import { FaArrowRight } from "react-icons/fa6";
import { motion } from "motion/react";
import { fadeIn } from "../../framerMotion/variants";

const AllExperience = () => {
  const experiece = [
    {
      job: "Front-End Developer",
      company: "Amazon",
      date: "2023 - Present",
      responsibilities: [
        "Implementing reusable components.",
        "Participating in large scale application.",
        "Working on the performance of web applications.",
        "Generating new ideas for better experience.",
      ],
    },
    {
      job: "Front-End Developer",
      company: "Amazon",
      date: "2023 - Present",
      responsibilities: [
        "Implementing reusable components.",
        "Participating in large scale application.",
        "Working on the performance of web applications.",
        "Generating new ideas for better experience.",
      ],
    },
    {
      job: "Front-End Developer",
      company: "Amazon",
      date: "2023 - Present",
      responsibilities: [
        "Implementing reusable components.",
        "Participating in large scale application.",
        "Working on the performance of web applications.",
        "Generating new ideas for better experience.",
      ],
    },
  ];
  return (
    <>
      <main>
        <div className="flex md:flex-row sm:flex-col justify-between items-center">
          {experiece.map((experieces, index) => {
            return (
              <Fragment key={index}>
                <SingleExperience experience={experieces} />
                {index < 2 ? (
                  <motion.div
                    variants={fadeIn("right", 0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: false, amount: 0 }}
                  >
                    <FaArrowRight className="text-6xl text-orange lg:block sm:hidden" />
                  </motion.div>
                ) : (
                  ""
                )}
              </Fragment>
            );
          })}
        </div>
      </main>
    </>
  );
};

export default AllExperience;
