import React from 'react'
import ProjectText from './ProjectText';
import SingleProject from './SingleProject';

const ProjectMain = () => {
    const projects = [
        {
            name:'Personal Portfolio & Blog Combo',
            year:'2023',
            align:'left',
            image:'/projectImg1.png',
            link:'#'
        },
        {
            name:'Interactive Dashboard',
            year:'2024',
            align:'right',
            image:'/projectImg2.jpg',
            link:'#'
        },
        {
            name:'E-Commerce Product Gallery',
            year:'2025',
            align:'left',
            image:'/projectImg3.jpg',
            link:'#'
        },
        {
            name:'Recipe Finder App',
            year:'2025',
            align:'right',
            image:'/projectImg4.jpg',
            link:'#'
        },
    ]
  return (
    <main id='projects' className='max-w-[1200px] mx-auto px-4'>
        <ProjectText/>
        <div className='flex flex-col gap-20 max-w-[900px] mx-auto mt-12'>
            {
                projects.map((items,index) => {
                    return <SingleProject key={index} name={items.name} year={items.year} align={items.align} image={items.image} link={items.link}/>
                })
            }
        </div>
    </main>
  )
}

export default ProjectMain;