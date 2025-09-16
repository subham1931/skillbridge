import React from 'react'
import HeroSection from '../components/HeroSection'
import Brands from '../components/Brands'
import VideoBox from '../components/VideoBox'
import Benifits from '../components/Benifits'
import OurCourse from '../components/OurCourse'

const Home = () => {
  return (
    <div className='w-full md:w-[1227px] mx-auto h-screen'>
        <HeroSection/>
        <Brands/>
        <VideoBox/>
        <Benifits/>
        <OurCourse/>
    </div>
  )
}

export default Home