import { useContext, useRef, useEffect } from 'react'
import { themeContext } from '../context/Theme-context'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger);


const AboutSection = ({ subTitle, title, desc, imgPath, additional, classes }) => {
    const { theme } = useContext(themeContext)
    const panel = useRef(null)

    useEffect(() => {
        const myDiv = panel.current
        gsap.fromTo(myDiv, {
            x: 100,
            opacity: 0,
            delay: .2
        }, {
            x: 0,
            duration: .7,
            opacity: 1,
            scrollTrigger: {
                trigger: myDiv
            }
        })

    }, [])



    return (
        <div  ref={panel} className={`panel flex gap-12 ${classes} max-md:flex-col max-md:items-center max-md:justify-center items-center border p-12 px-8 rounded-xl `}>
            <div className="md:max-w-[550px]  max-md:w-full  max-[1150px]:max-w-full">
                <div className={`${additional ? 'mr-12 max-md:mr-0 text-right' : 'ml-2 max-md:ml-0 max-md:text-center '}`}>
                    <p className='subTitle'>{subTitle}</p>
                    <h2 className='title'>{title}</h2>
                </div>

                <p className={`leading-[37px] max-md:max-w-[90%] max-md:mx-auto relative text-justify max-md:left-0 left-2 ${theme === 'darkmode' ? 'text-white' : 'text-[#373737]}'}`}>{desc}</p>
            </div>
            <div className="img-container">
                <img src={imgPath} alt='server' />
            </div>
        </div>
    )
}
export default AboutSection