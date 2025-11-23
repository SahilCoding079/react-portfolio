import React from "react";

const SingleSkill = ({ skill, icon }) => {
  return (
    <main>
      <div className="hover:-translate-y-10 transition-all duration-500">
        <div className="flex items-center gap-2 flex-col relative">
          <div className=" bg-white h-[100px] w-[100px] flex justify-center items-center rounded-full hover:text-darkGrey hover:scale-105 transform transition-all duration-500 text-6xl border-4 border-orange text-cyan">
            {icon}
          </div>
          <p className="text-white">{skill}</p>
        </div>
        <div className="w-[100px] h-[200px] bg-orange absolute top-[50px] -z-10"></div>
      </div>
    </main>
  );
};

export default SingleSkill;
