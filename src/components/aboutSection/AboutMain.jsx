import React from 'react'
import AboutText from './AboutText'
import AboutPic from './AboutPic'

const AboutMain = () => {
  return (
    <main id='about' className='flex md:flex-row sm:flex-col md:text-left sm:text-center justify-between md:items-start sm:items-center gap-12 max-w-[1200px] mx-auto mt-[100px] px-4'>
      <div>
        <AboutText />
      </div>
      <div>
        <AboutPic />
      </div>
    </main>
  )
}

export default AboutMain