import React from "react";
import HeroPic from "./HeroPic";
import HeroText from "./HeroText";
import { motion } from "motion/react";
import { fadeIn } from "../../framerMotion/variants";

const HeroMain = () => {
  return (
    <>
      <main className="pt-40 pb-16 overflow-hidden">
        <div className="max-w-[1200px] relative mx-auto flex md:flex-row sm:flex-col justify-between items-center gap-4 px-4">
          <HeroText />
          <HeroPic />
        </div>
      </main>
    </>
  );
};

export default HeroMain;
