import React, { useContext, useState } from 'react'
import ChatImg from '../assets/imgs/chat message.svg'
import { themeContext } from '../context/Theme-context'


export const Contact = () => {

  const [formData, setFromData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const updateData = (e) => {
    const { name, value } = e.target

    setFromData(prev => {
      return { ...prev, [name]: value }
    })
  }

  const LinkBtn = () => {
    const { message } = formData
    return (<a className='mainBtn text-center' href={`mailto:amrelskhawy2022@gmail.com?subject=New%20Client&body=${message}`}>
      Send
    </a>)
  }

  const { theme } = useContext(themeContext)
  return (
    <section id='contact' className=' max-[500px]:p-12  container mx-auto max-w-[1100px] pb-32 flex flex-col  items-center w-full'>

      <div className='text-center w-fit mb-12 '>
        <p className='subTitle mb-2 text-2xl '>Contact Us</p>
        <h2 className='title max-[500px]:text-[30px]'>Let Us Hear From You</h2>
      </div>
      <div className='grid grid-cols-2 max-[870px]:grid-cols-1  gap-4 items-center '>
        <div className="">
          <form className='grid gap-3' action="">
            <input onChange={updateData} name='name' placeholder='Your Name' className={`formInput ${theme === 'lightMode' ? '' : 'bg-transparent text-white placeholder:text-white border-white'}`} type="text" />
            <input onChange={updateData} name='email' placeholder='Your Email' className={`formInput ${theme === 'lightMode' ? '' : 'bg-transparent text-white placeholder:text-white border-white'}`} type="email" />
            <textarea onChange={updateData} name='message' placeholder='Message' style={{ resize: 'none' }} className={`formInput h-36 flex justify-start items-start ${theme === 'lightMode' ? '' : 'bg-transparent text-white placeholder:text-white border-white'}`} type="textarea" id="" />
            <LinkBtn label={"Send"} mail={formData.email} className='mainBtn my-0' >Send</LinkBtn>
          </form>
        </div>
        <div className="max-[500px]:w-[70%] mx-auto">
          <img className='relative -top-10' src={ChatImg} alt='' />
        </div>
      </div>
    </section>
  )
}
