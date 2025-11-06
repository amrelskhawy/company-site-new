import React from 'react'
import { Link } from 'react-router-dom'
const PortfolioCard = ({ project}) => {

    const { skills, image,projectLink } = project

      const myImg = new URL(`../assets/imgs/portfolio/${image}`, import.meta.url).href;


    return (
        <div className={` group   max-h-96 overflow-hidden relative  rounded-xl w-full`}>
            <img className=' w-full object-center object-cover h-96 z-10' src={myImg} alt='' />
            
            <div className='absolute bg-black/50 group-hover:flex transition-all duration-700 backdrop-blur-sm hidden top-0 left-0 w-full h-full  justify-center items-center text-white z-10'>
                <Link className='py-2 px-4 border rounded-lg z-10 text-xs'
                to={projectLink } target={'_blank'}>
                    View Project</Link>
                <div className='absolute bg-gradient-to-t from-black/80 to-transparent w-full  h-48 left-0 bottom-0 flex items-end  '>
                <div className='flex-wrap items-center gap-1 gap-y-0 m-2 mb-1 ml-4 flex h-24  '>
                {
                    skills.split(',').map(skill => (
                        <p key={skill} className='p-2 px-4 text-white/70  text-xs border w-fit rounded-xl'>{skill}</p>
                    ))
                }
                </div>
            </div>
            </div>
           
        </div>
    )
}


export default PortfolioCard
