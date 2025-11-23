import React from "react";
import ContactMeLeft from "./ContactMeLeft";
import ContactMeRight from "./ContactMeRight";

const ContactMeMain = () => {
  return (
    <>
      <main id="contact" className="max-w-[1200px] mx-auto px-4 mt-[100px] justify-center items-center">
        <div>
            <h2 className="text-6xl text-cyan text-center">Contact Me</h2>
          <div className="flex justify-between gap-24 p-8 bg-brown rounded-2xl lg:flex-row sm:flex-col">
            <ContactMeLeft />
            <ContactMeRight />
          </div>
        </div>
      </main>
    </>
  );
};

export default ContactMeMain;
