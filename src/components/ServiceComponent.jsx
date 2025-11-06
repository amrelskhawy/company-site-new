import React, { useRef, useEffect } from 'react'
import { useContext } from 'react'
import { themeContext } from '../context/Theme-context'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger);



const ServiceComponent = ({ icon, heading, paragraph, servicesSection }) => {


    const service = useRef(null)


    useEffect(() => {
        const myDiv = service.current
        gsap.fromTo(myDiv, {
            y: 100,
            opacity: 0,
        }, {
            y: 0,
            duration: .5,
            opacity: 1,
            scrollTrigger: {
                trigger: myDiv
            }
        })

    }, [])



    const { theme } = useContext(themeContext)
    return (
        <div ref={service} className={`p-8 border rounded-lg hover:bg-mainColor group hover:scale-[1.02] cursor-pointer transition-all duration-500`}>

            <div className='grid  gap-2'>
                <div>
                    <span className='font-normal inline-block relative mb-2 text-xl transition-all duration-500 group-hover:bg-white bg-mainColor p-3 text-white group-hover:text-mainColor 
                    rounded-lg '>{icon}</span>
                    <h3 className={`flex items-center group-hover:text-white transition-all duration-500    gap-4 text-xl  max-[450px]:text-xl font-bold ${theme === 'lightMode' ? 'text-[#333]' : 'text-white'}`}>
                        {heading}</h3>
                </div>
                <hr className={`my-2`} />
                <p className='leading-[190%] group-hover:text-white/70 transition-all duration-500  text-sm text-[#777]'>
                    {paragraph}
                </p>
            </div>
        </div>
    )
}

export default ServiceComponent
