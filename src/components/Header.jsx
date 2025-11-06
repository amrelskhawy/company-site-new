import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { HiMoon } from "react-icons/hi"
import { MdOutlineLightMode } from "react-icons/md"
import { FaBarsStaggered } from "react-icons/fa6";
import { IoMdExit } from "react-icons/io"
import { useContext } from 'react'
import { themeContext } from '../context/Theme-context'
import AnkorLink from "react-anchor-link-smooth-scroll"
import logo from "../assets/imgs/logo.svg"
import logoWhite from "../assets/imgs/whiteLogo.svg"


const Header = () => {

  const { theme, setTheTheme } = useContext(themeContext)

  const body = document.querySelector('body')

  body.classList.add(theme)

  const changeTheme = () => {
    body.classList = []
    setTheTheme()
  }
  const Links = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Services', '#services'],
    ['Portfolio', '#portfolio'],
    ['Contact Us', '#contact'],
  ]

  const [isHide, setIsHide] = useState(true)

  const toggleSticky = () => {
    const header = document.querySelector('header')

    // Check if the media query is true
    if (window.pageYOffset > 90) {
      header.classList.add('stickyHeader')
    } else header.classList.remove('stickyHeader')
    // if (mediaQuery.matches) {
      // Then trigger an alert
  
    // }
  }

  window.addEventListener("scroll", () => {
    toggleSticky()
  })


  return (
    <header className={`flex  transition-all duration-500 ${theme} fixed z-40 px-12 py-6 items-center justify-between w-screen mx-auto`}>
      <Link to={'https://replcode.com/'} className='font-bold text-2xl'>
        <img className={`w-40`} src={theme === 'lightMode' ?  logo : logoWhite} alt="logo"/>
      </Link>

      <div className={`header-links ${isHide === true ? 'max-[950px]:-right-96' : 'max-[950px]:right-0 '} transition-all duration-500 max-[950px]:flex-col max-[950px]:absolute max-[950px]:justify-center  max-[950px]:top-0 
      ${theme === 'lightMode' ? 'max-[950px]:bg-white  z-50' : 'max-[950px]:bg-black'}
       max-[950px]:p-12 max-[950px]:h-screen flex items-center gap-6`}>
        <IoMdExit onClick={() => setIsHide(!isHide)} className={`cursor-pointer absolute top-20  hidden max-[950px]:block ${theme === 'lightMode' ? 'text-slate-700' : 'text-white'} text-2xl`} />
        {Links.map(([title, url]) => (
          <AnkorLink key={title} href={url} className={`rounded-lg px-3 py-2 ${theme === 'lightMode' ? 'text-slate-700' : 'text-white'} font-medium hover:bg-slate-100 hover:text-mainColor`}>{title}</AnkorLink>
        ))}
        <div onClick={() => {
          changeTheme()
        }} className={`mode-switcher border p-2 rounded-full cursor-pointer hover:text-white hover:bg-slate-700 border-slate-700`}>
          {theme === 'lightMode' ? <HiMoon /> : <MdOutlineLightMode />}
        </div>
      </div>
      <FaBarsStaggered onClick={() => setIsHide(!isHide)} className={`text-2xl hidden max-[950px]:block cursor-pointer ${theme === "lightMode" ? 'text-mainColor' : 'text-white'} transition-all duration-500`} />
    </header>
  )
}

export default Header