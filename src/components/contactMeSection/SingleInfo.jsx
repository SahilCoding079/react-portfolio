import React from 'react'

const SingleInfo = ({text,Image}) => {
  return (
    <>
    <main className='flex gap-4 items-center justify-start'>
        <Image className='text-3xl'/>
        <p>{text}</p>
    </main>
    </>
  )
}

export default SingleInfo;