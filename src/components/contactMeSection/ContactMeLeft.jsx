import React from "react";
import ContactForm from "./ContactForm";

const ContactMeLeft = () => {
  return (
    <>
      <main className="flex flex-col gap-8 w-full">
        <div>
          <h2 className="text-orange text-3xl capitalize mb-4">get in touch</h2>
          <p className="text-white">
            Feel free to reach out if you like to collaborate
            <br />
            you are just a few clicks away!
          </p>
        </div>
        <ContactForm />
      </main>
    </>
  );
};

export default ContactMeLeft;
