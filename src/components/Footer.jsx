import { BsFacebook } from "react-icons/bs";
import { AiFillLinkedin } from "react-icons/ai"
import { Link } from 'react-router-dom'


const Footer = () => {

  return (
    <footer className=' flex justify-between max-[700px]:flex-col max-[700px]:gap-y-4  items-center text-white bg-mainColor p-6 px-12'>
      <p className='flex max-[445px]:text-sm max-[400px]:text-xs'>&copy;
        ReplCode {new Date().getFullYear()}. All Rights Reserved </p>
      <p className='flex  gap-4 text-md justify-center items-center' ><Link target={'_blank'} to={'https://www.facebook.com/replcode'}><BsFacebook className='text-2xl' /></Link> <Link target={'_blank'} to={'https://www.linkedin.com/company/replcode/'}> <AiFillLinkedin className='text-3xl' /></Link> </p>
    </footer>
  )
}

export default Footer