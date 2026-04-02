import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Roles from './components/Roles'
import Achievements from './components/Achievements'
import Awards from './components/Awards'
import Expertise from './components/Expertise'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Roles />
        <Achievements />
        <Awards />
        <Expertise />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
