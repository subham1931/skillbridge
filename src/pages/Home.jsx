import React from 'react'
import HeroSection from '../components/HeroSection'
import Brands from '../components/Brands'
import VideoBox from '../components/VideoBox'
import Benifits from '../components/Benifits'
import OurCourse from '../components/OurCourse'
import Testomonials from '../components/Testomonials'
import Pricing from '../components/Pricing'
import FAQ from '../components/FAQ'

const Home = () => {
  return (
    // <div className='w-[358px] md:w-[1280px] lg:w-[1600px] mx-auto '>
    <div className='w-full px-5 md:px-15'>
        <HeroSection/>
        <Brands/>
        <VideoBox/>
        <Benifits/>
        <OurCourse/>
        <Testomonials/>
        <Pricing/>
        <FAQ/>
    </div>
  )
}

export default Home