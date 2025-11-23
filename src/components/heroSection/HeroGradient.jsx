import React from 'react'

const HeroGradient = () => {
  return (
    <>
        <div className='absolute top-0 right-[400px] shadow-cyanMediumShadow -z-10 animate-pulse'></div>
        <div className='absolute top-0 right-0 shadow-orangeMediumShadow -z-10 animate-pulse'></div>
        <div className='absolute top-[300px] left-0 shadow-cyanMediumShadow -z-10 opacity-50'></div>
        <div className='absolute top-[500px] left-0 shadow-orangeMediumShadow -z-10 opacity-50'></div>
    </>
  )
}

export default HeroGradient;