import React from 'react'
import ServiceComponent from './ServiceComponent'
import { BiCodeAlt,BiMobileAlt } from "react-icons/bi"
import { CgBrowser } from "react-icons/cg"
import { MdDesignServices } from "react-icons/md"
import { IoAnalyticsOutline } from "react-icons/io5"
import { RiUserVoiceLine } from "react-icons/ri"


const Services = () => {
  const data = [
    {
      icon: <BiCodeAlt />,
      heading: "Custom Software Development",
      paragraph: "Offer custom software development services to clients that require tailored solutions for their business needs."
    },
    {
      icon: <CgBrowser />,
      heading: "Web Development",
      paragraph: "Provide web development services including website design, development, maintenance and optimization."
    },
    {
      icon: <BiMobileAlt />,
      heading: "Mobile App Development",
      paragraph: "Develop mobile applications for iOS and Android platforms, including native and hybrid apps."
    },
    {
      icon: <MdDesignServices />,
      heading: "UI/UX Design",
      paragraph: "Offer user interface and user experience design services to ensure that the software is easy to use and visually appealing."
    },
    {
      icon: <IoAnalyticsOutline />,
      heading: "Digital Marketing",
      paragraph: "Help clients promote their software products through digital marketing strategies such as SEO, PPC advertising, social media marketing etc."
    },
    {
      icon: <RiUserVoiceLine />,
      heading: "Consulting Services",
      paragraph: "Offer consulting services to help clients make informed decisions about their technology investments."
    },

  ]


  return (
    <section id='services' className=' mb-12 pt-24 pb-8 flex flex-col items-center  w-full h-fit'>
      <h2 className='title mb-12  '><span className='text-mainColor '>Our</span> Services</h2>
      <div className='f'>

      <p className={`text-center text-3xl max-w-[750px] max-[700px]:text-xl max-[700px]:px-8 max-[700px]:text-left`}><strong className={`text-mainColor/70 uppercase`}>A complete team</strong> to turn your idea into a powerful, competitive software <span className={`line-through`}>through </span>:</p>
      </div>
      <div className='p-12  px-24 max-[1150px]:px-8 w-full '>
      
        <div className='max-[1150px]:grid  flex gap-2 w-fit mx-auto max-w-[1100px]  items-center container'>
          <div className='grid grid-cols-2 max-[700px]:grid-cols-1 gap-8'  >
            {
              data.map((ele, i) => (<ServiceComponent  key={i} {...ele} number={i + 1} />))
            }
          </div>
          
        </div>
      </div>
    </section>
  )
}
export default Services