import React from 'react'

const FooterMain = () => {
    const links = [
        {
            link:'About Me',
            section:'about'
        },
        {
            link:'Skills',
            section:'skills'
        },
        {
            link:'Experience',
            section:'experience'
        },
        {
            link:'Projects',
            section:'projects'
        },
        {
            link:'Contact',
            section:'contact'
        },
    ]
  return (
    <>
    <main className='px-4'>
        <div className='w-full h-[1px] bg-lightGrey mt-24'></div>
        <div className='md:flex sm:hidden justify-between mt-4 max-w-[1200px] mx-auto'>
            <p className='text-3xl text-lightGrey'>Sahil Sinha</p>
            <ul className='flex gap-4 text-lightGrey text-xl'>
                {
                    links.map((links,index) => {
                        return (
                            <li key={index}>
                                <a href="#" className='hover:text-white transition-all duration-500'>{links.link}</a>
                            </li>
                        )
                    })
                }
            </ul>
        </div>
        <p className='text-right text-sm text-lightBrown max-w-[1200px] mx-auto mt-2 mb-12'>&copy; 2025 Sahil | All Rights Reserved</p>
    </main>
    </>
  )
}

export default FooterMain;