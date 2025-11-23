import React from "react";
import SkillText from "./skillText";
import SingleSkill from "./SingleSkill";
import AllSkill from "./AllSkill";
import AllSkillSm from "./AllSkillSm";

const SkillMain = () => {
  return (
    <>
      <div id="skills">
        <div className="max-w-[1200px] mx-auto px-4 min-h-[600px] relative overflow-hidden">
          <SkillText />
          <div className="bottom-[50px] absolute left-[50%] -translate-x-[50%] lg:block sm:hidden">
            <AllSkill />
          </div>
          <div className="sm:block lg:hidden">
            <AllSkillSm/>
          </div>
        </div>
      </div>
    </>
  );
};

export default SkillMain;
