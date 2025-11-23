import React, { useState } from "react";
import { useRef } from "react";
import emailjs from "@emailjs/browser";

const ContactForm = () => {
  const form = useRef();
  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [message,setMessage] = useState('');
  const [success,setSucccess] = useState('');


  const handleName = (e) =>{
    setName(e.target.value)
  }
  const handleEmail = (e) =>{
    setEmail(e.target.value)
  }
  const handleMessage = (e) =>{
    setMessage(e.target.value)
  }

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_8xnne4e", "template_379unwd", form.current, {
        publicKey: "y9MGH5RmA8lr5QFTT",
      })
      .then(
        () => {
          alert("SUCCESS!");
          setName('');
          setEmail('');
          setMessage('');
        },
        (error) => {
          alert("FAILED...", error.text);
        }
      );
  };
  return (
    <>
      <main>
        <form
          className="flex flex-col gap-4 text-white"
          ref={form}
          onSubmit={sendEmail}
        >
          <input
          value={name}
          onChange={handleName}
            name="from_name"
            type="text"
            placeholder="Your name"
            required
            className="h-12 px-2 bg-lightBrown rounded-lg"
          />
          <input
          value={email}
          onChange={handleEmail}
            name="from_email"
            type="text"
            placeholder="Your Email"
            required
            className="h-12 px-2 bg-lightBrown rounded-lg"
          />
          <textarea
          value={message}
          onChange={handleMessage}
            name="message"
            placeholder="Message"
            rows={9}
            cols={50}
            className="p-2 bg-lightBrown rounded-lg"
          />
          <button className="w-full border border-cyan text-white h-12 font-bold text-xl hover:bg-darkCyan bg-cyan transition-all duration-500">
            Send
          </button>
        </form>
      </main>
    </>
  );
};

export default ContactForm;
