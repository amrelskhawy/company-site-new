import React, { useState } from "react";
import PortfolioCard from './PortfolioCard'
import PortfolioData from "../portfolio"

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import { CgScrollH } from "react-icons/cg"
// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";




export const Portfolio = () => {

    const [data, setData] = useState(PortfolioData)
    const [myFilter, setMyFilter] = useState("")


    const setTheFilter = (val) => {
        setMyFilter(val)
    }

    const mainData = PortfolioData

    const filterization = (val) => {
        setData(mainData.filter(current => current['filter'] === val))
        setTheFilter(val)
        console.log(myFilter);
    }


    const filters = [
        "pure", "angular", "react", "wordpress"
    ]

    const toggleActive = (e) => {
        const filterBtns = document.querySelectorAll('.filter-btn')
        filterization(e.target.value)
        filterBtns.forEach(btn => {
            btn.classList.remove('active')
            e.target.classList.add('active');
        })

    }




    return (
        <section id='portfolio' className='section container mx-auto py-24 '>
            <div className='text-center w-fit '>
                <p className='subTitle'>Interested to see</p>
                <h2 className='title'>Our Portfolio</h2>
            </div>
            {/* Filter Btns */}
            <div className='flex gap-4 flex-wrap justify-center p-2'>
            <button onClick={(e) => {
                toggleActive(e);
                setData(mainData)
            }} className={`text-xl hover:active active hover:scale-105 filter-btn transition-all capitalize max-[950px]:px-4 p-2 px-6 border border-mainColor rounded-lg`} >All</button>
                {
                    filters.map((ele, index) => (<button onClick={(e) => toggleActive(e)} className={`text-xl hover:active hover:scale-105 filter-btn transition-all capitalize max-[950px]:px-4 p-2 px-6 border border-mainColor rounded-lg`} value={ele} key={index}>{ele}</button>))
                }
            </div>
            <div className='mt-12 p-8 w-full '>
                <Swiper
                    slidesPerView={1}
                    spaceBetween={30}
                    pagination={{
                        clickable: true,
                    }}
                    breakpoints={{
                        550: {
                            slidesPerView: 2,
                            spaceBetween: 20,
                        },
                        820: {
                            slidesPerView: 3,
                            spaceBetween: 20,
                        },
                    }}
                    modules={[Pagination]}
                    className="mySwiper"
                >
                    {
                        data.map((project, index) =>

                        (<SwiperSlide key={index} className=" ">
                            <PortfolioCard current={index + 1} len={data.length} project={project} />
                        </SwiperSlide>))
                    }

                </Swiper>
                <div className={'flex relative m-8 text-xl items-center justify-center gap-4 ' }>
                    <p>Scroll Left and Right</p>
                    <CgScrollH className="text-3xl" />
                    
                </div>
            </div>
        </section>
    )
}

export default Portfolio
