import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import About from './About';
import Projects from './Skills';
import Skills from './Skills';
import Contact from './Contact';
import Footer from './Footer';
import Experience from './Experience';
export default function Home() {
    return (
        <>
          <Navbar />
          <Hero/>
          <About/>
          <Skills/>
          <Experience/>
          <Contact/>
          <Footer/> 
         </>
    )

}