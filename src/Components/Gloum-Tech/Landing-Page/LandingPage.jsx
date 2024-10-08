import React from 'react'
import Navbar from '../Navbar'
import FirstPage from '../FirstPage'
import Help from '../Help'
import GloumServices from '../GloumServices'
import CustomSoftwareDevelopmentSection from '../CustomSoftwareDevelopmentSection'
import PositiveChange from '../PositiveChange'
import GloumCollaborate from '../GloumCollaborate'
import GloumTestimonial from '../GloumTestimonial'
import Servicesprovide from '../Servicesprovide'
import AboutUsSection from '../AboutUsSection/AboutUsSection'
import GloumFooter from '../GloumFooter'
import GloumCareer from '../InnerSection/GloumCareer'
import GloumOpportunity from '../InnerSection/GloumOpportunity '

function LandingPage() {
  return (
    <>
    <div>
        <Navbar/>
        {/* <FirstPage/>  */}
         <GloumServices/>
         <Help/>
       
       
        
        <CustomSoftwareDevelopmentSection/>
        <PositiveChange/>
        <GloumCollaborate/> 
      
        
      
       
        {/* <GloumTestimonial/> */}
        {/* <Servicesprovide/> */}
       {/* <GloumFooter/> */}
     
       
        
    </div>
    </>
  )
}

export default LandingPage