import React from 'react'
import AboutSection from "../components/AboutSection"

// Images
import About1 from "../assets/imgs/young people discussing team project at a laptop.png"
import About2 from "../assets/imgs/coding sign.png"
import About3 from "../assets/imgs/Computer monitor with programming code on screen.png"


const About = () => {

  const AboutServices = [
    [
      "Of course, you ask ?",
      "who are we ?",
      "We are a team of passionate individuals who have come together to build innovative software solutions for businesses. Our goal is to help companies streamline their operations and achieve their objectives through the power of technology.",
      About1
    ],
    [
      "Why do you",
      "choose us ?",
      "At our core, we value honesty, integrity, and transparency. We believe that open communication is key to building strong relationships with our clients and delivering successful projects. We strive to exceed expectations and provide exceptional customer service every step of the way."      ,
      About2
    ],
    [
      "What do we ",
      "Featured in?",
      "In creating web, mobile and desktop applications with creative UI Designs",
      About3
    ],
    
  ]



    
  return (
    <section id='about' className='container  relative mx-auto w-full h-fit flex flex-col py-24 justify-center items-center gap-2 '>
      <h2  className='text-3xl font-medium '><span className='text-mainColor'>About</span> Us</h2>
      {/* <AboutPath id='aboutPath' className='absolute  md:block hidden z-[-1]  mt-8 w-full' /> */}

      <div className='relative max-[500px]:m-8 top-10 flex flex-col gap-12 max[880px]:p-12 '>
        
        {AboutServices.map(([subTitle, title, desc, imgPath], i) => (<AboutSection key={title}subTitle={subTitle} title={title} desc={desc} imgPath={imgPath} classes={(i+1) % 2 === 0 ? 'flex-row-reverse gap-12' : ''} />)) }
      </div>
    </section>
  )
}

export default About
