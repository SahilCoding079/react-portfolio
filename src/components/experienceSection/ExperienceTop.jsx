import React from 'react'
import ExperienceTopLeft from './ExperienceTopLeft';
import ExperienceTopMiddle from './ExperienceTopMiddle';
import ExperienceTopRight from './ExperienceTopRight';

const ExperienceTop = () => {
  return (
    <>
    <main className='flex lg:flex-row sm:flex-col gap-4 items-center justify-center'>
      <ExperienceTopLeft/>
      <ExperienceTopMiddle/>
      <ExperienceTopRight/>
    </main>
    </>
  )
}

export default ExperienceTop;