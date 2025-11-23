import React from 'react'

const SingleContactSocial = ({link,Icon}) => {
  return (
    <>
    <main className='text-2xl h-12 w-12 border border-orange rounded-full text-orange p-3 flex justify-center items-center'>
        <a href={link}><Icon /></a>
    </main>
    </>
  )
}

export default SingleContactSocial