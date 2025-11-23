import React from "react";
import ExperienceInfo from "./ExperienceInfo";

const ExperienceTopLeft = () => {
  return (
    <>
      <main>
        <div className="flex flex-col gap-6 w-[300px] ">
          <h2 className="text-orange text-3xl font-special uppercase font-bold text-center">
            since 2023
          </h2>
          <div className="flex justify-center items-center gap-4">
            <ExperienceInfo number="2" text="Years" />
            <p className="font-bold text-6xl text-lightBrown">-</p>
            <ExperienceInfo number="23" text="Websites" />
          </div>
          <p className="text-center text-white">
            With 2 years of experience building dynamic and user-friendly web application
          </p>
          <ExperienceInfo number="$100k" text="Max Budget" />
        </div>
      </main>
    </>
  );
};

export default ExperienceTopLeft;
