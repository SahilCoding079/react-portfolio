import React from 'react'
import ExperienceText from './ExperienceText';
import ExperienceTop from './ExperienceTop';
import AllExperience from './AllExperience';

const ExperienceMain = () => {
  return (
    <>
    <main id='experience' className='max-w-[1200px] mx-auto px-4'>
        <ExperienceText/>
        <ExperienceTop/>
        <div className='w-full h-1 bg-lightBrown mt-4 lg:block sm:hidden'></div>
        <AllExperience/>
    </main>
    </>
  )
}

export default ExperienceMain;