import React from 'react'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Work from '../components/Work'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import ScrollToTop from '../components/ScrollToTop'

const Home = () => {
  return (
   <div>
   <Hero />
   <div className='section-divider mx-auto w-3/4'></div>
   <About/>
   <div className='section-divider mx-auto w-3/4'></div>
    <Skills/>
    <div className='section-divider mx-auto w-3/4'></div>
    <Projects/>
    <div className='section-divider mx-auto w-3/4'></div>
    <Work/>
    <div className='section-divider mx-auto w-3/4'></div>
    <Contact/>
    <Footer/>
    <ScrollToTop/>
   </div>
  )
}

export default Home