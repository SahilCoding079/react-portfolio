import React from 'react';
import { HiOutlineMail } from "react-icons/hi";
import { FiPhone } from "react-icons/fi";
import { SlLocationPin } from "react-icons/sl";
import SingleInfo from './SingleInfo';

const ContactInfo = () => {
  return (
    <>
    <main className='flex flex-col text-white gap-4'>
        <SingleInfo text="sahil@gmail.com" Image={HiOutlineMail}/>
        <SingleInfo text="+91 0000000000" Image={FiPhone}/>
        <SingleInfo text="Sahil, India" Image={SlLocationPin}/>
    </main>
    </>
  )
}

export default ContactInfo;