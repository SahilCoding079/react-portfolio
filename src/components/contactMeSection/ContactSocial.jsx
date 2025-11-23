import React from 'react'
import SingleContactSocial from './SingleContactSocial';
import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

const ContactSocial = () => {
  return (
    <>
    <main className='flex gap-4'>
        <SingleContactSocial link="#" Icon={FaGithub}/>
        <SingleContactSocial link="#" Icon={FaLinkedinIn}/>
        <SingleContactSocial link="#" Icon={FaInstagram}/>
    </main>
    </>
  )
}

export default ContactSocial;