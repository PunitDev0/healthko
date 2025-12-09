import React from 'react'
import Header from './header'
import HeroSection from './her-section'
import SearchSection from './search-section'
import ServicesFeature from './services-secion'
import ExpertsSection from './experts-section'
import AppointmentSection from './appoitment-section'
import HowItWorksSection from './how-its-works'
import TestimonialsSlider from './testimonials-slider'
import FaqSection from './faq-section'
import NewsHero from './news-hero'
import Footer from './Footer'

function LandingPage() {
  return (
    <div className=''>
      <Header/>
      <HeroSection/>
      <SearchSection/>
      <ServicesFeature/>
      <ExpertsSection/>
      <AppointmentSection/>
      <HowItWorksSection/>

      <TestimonialsSlider/>
      <FaqSection/>
      <NewsHero/>
      <Footer/>
    </div>
  )
}

export default LandingPage
