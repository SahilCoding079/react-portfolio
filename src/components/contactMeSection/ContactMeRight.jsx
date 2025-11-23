import React from "react";
import ContactInfo from "./ContactInfo";
import ContactSocial from "./ContactSocial";

const ContactMeRight = () => {
  return (
    <>
      <main>
        <div className="flex flex-col justify-center items-center gap-12">
          <img src="/email.jpg" alt="" className="rounded-full max-w-[300px]" />
          <ContactInfo/>
          <ContactSocial/>
        </div>
      </main>
    </>
  );
};

export default ContactMeRight;
