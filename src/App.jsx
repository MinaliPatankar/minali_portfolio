import React from 'react'
import { Navbar, Hero, About, Experience, Skills, Projects, Contact } from './Components'
import StarsCanvas from './Components/Canvas/Stars'
import { BrowserRouter } from 'react-router-dom'
import hero from './assets/hero.mp4';

const App = () => {
  return (
    <BrowserRouter>
      <div className="background relative z-0 bg-[#282C33]">
          <div className="fixed inset-0 -z-10">
          <StarsCanvas />
        </div>
        {/* <div className='bg-cover bg-no-repeat bg-center' style={{ backgroundImage: `url(${heroBg})`  }}> */}
        <div className="relative w-full h-screen overflow-hidden">

          {/* Background Video */}
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            src={hero}
            autoPlay
            loop
            muted
            playsInline
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/70"></div>
          <Navbar />
          <Hero />
        </div>
        <About />
        <Experience />
        <Skills />
        <Projects />
        <div className='relative z-0 bg-black'>
          <Contact />
          <StarsCanvas/>
        </div>
      </div>
    </BrowserRouter >
  )
}

export default App
