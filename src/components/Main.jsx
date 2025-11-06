import React, { useContext } from 'react'
import MainPic from "../assets/imgs/main.png"
import TailwindCss from "../assets/imgs/tailwind-css-seeklogo.com.svg"
import ReactJs from "../assets/imgs/react-2.svg"
import NodeJS from "../assets/imgs/nodejs-icon.svg"
import Angular from "../assets/imgs/angular-icon-1.svg"
import AnchorLink from 'react-anchor-link-smooth-scroll'
import { themeContext } from '../context/Theme-context'
const Main = () => {
  const { theme } = useContext(themeContext)
  return (
    <section id='home' className='relative pb-12 pt-32 h-fit gap-10 flex flex-col items-center justify-center'>
      <div className="relative">
        <img className='absolute max-[1150px]:top-[38%] techIcon w-12 max-[500px]:right-4 -right-[10%]  top-[20%]' src={TailwindCss} alt="" />

        <img className='absolute max-[500px]:top-[20%] techIcon w-12  max-md:-left-[1%] -left-[9%] top-[20%] ' src={ReactJs} alt="" />

        <h1 className=' mb-12 font-[300] text-5xl max-md:text-3xl text-center leading-snug  '>
          Turning Your <span className='font-bold text-mainColor'>Ideas</span> Into <br />
          Cutting-edge &#60;/<span className='font-[600]' >Technologies</span>&#62;
        </h1>
        <img className=' mt-6 max-w-[900px] w-full max-md:w-full mx-auto ' src={MainPic} alt="main" />


        <img className='absolute techIcon w-12  max-[500px]:left-2 max-md:-bottom-[25%] -left-[12%] bottom-[10%]' src={NodeJS} alt="" />

        <img className='absolute techIcon w-12 max-md:right-[5%] max-md:-bottom-[10%] -right-28 bottom-[12%]' src={Angular} alt="" />
      </div>
      <AnchorLink className={` 
      ${theme === "lightMode" ? 'border-mainColor text-mainColor border hover:text-white' : 'border hover:border-mainColor   text-white'} transition-all text-mainColor 
      max-[600px]:text-sm
      hover:bg-mainColor  p-3 rounded-lg px-8 text-xl hover:font-[500] hover:scale-90`} href="#services">Ready To Explore ? </AnchorLink>

    </section>
  )
}

export default Main 
