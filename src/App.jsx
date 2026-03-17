import React, { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import BookingForm from './components/BookingForm'
import Footer from './components/Footer'
import PreLoader from './components/PreLoader'
import InteractiveBackground from './components/InteractiveBackground'
import CustomCursor from './components/CustomCursor'

import './components/Services.css'
import './components/Portfolio.css'
import './components/BookingForm.css'
import './components/Footer.css'

function App() {
  const [isLoaded, setIsLoaded] = useState(false)

  return (
    <>
      <CustomCursor />
      <InteractiveBackground />
      <AnimatePresence>
        {!isLoaded && <PreLoader key="preloader" onComplete={() => setIsLoaded(true)} />}
      </AnimatePresence>
      
      <Navbar />
      <main>
        <Hero isLoaded={isLoaded} />
        <Services />
        <Portfolio />
        <BookingForm />
      </main>
      <Footer />
    </>
  )
}

export default App
