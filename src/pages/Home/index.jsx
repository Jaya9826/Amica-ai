import React, { useRef } from 'react'
import {Box, Slider} from '@chakra-ui/react'
import Navbar from "./Navbar";
import AboutPage from './AboutPage';
import Sliderpage from './Sliderpage'
import AmicaInsightSection from './AmicaInsightSection'
import Amicasection from "./Amicasection"
import AspectGrid from './AspectGrid'
import AmicaStatsVoices from './AmicaStatsVoices'
import FaqAndNotify from './FaqAndNotify'
import Footer from './Footer';
import { Link } from '@chakra-ui/react';

function index() {
    const sliderRef = useRef(null);
     const homeRef = useRef(null);
     const featureRef = useRef(null);
  return (
    <>
    <Link href="/privacy-policy" isExternal>
  Privacy Policy
</Link>
<Box>
       <Navbar 
       scrollToSlider={() => sliderRef.current?.scrollIntoView({ behavior: 'smooth' })}
         scrollToHome={() => homeRef.current?.scrollIntoView({ behavior: 'smooth' })}
         scrollTpFeature={() => featureRef.current?.scrollIntoView({ behavior: 'smooth' })} />
      <Box ref={homeRef}>
        <AboutPage />
      </Box>
       <Box ref={sliderRef}>
        <Sliderpage />
      </Box>
       <AmicaInsightSection />
       <Box ref={featureRef}>
        <Amicasection />
       </Box>
       <AspectGrid />
       <AmicaStatsVoices />
       <FaqAndNotify />
       <Footer />
    </Box>
    </>
    
  )
}

export default index
