import { useState } from 'react'
import Navbar from "./Components/Navbar"
import Hero from './Components/Hero'
import EventInfo from './Components/EventInfo'
import Marcas from './Components/Marcas'
import Tickets from './Components/Tickets'
import Oradores from './Components/Oradores'
import CTA from './Components/CTA'
import Footer from './Components/Footer'

function App() {

  return (
    <>
    <Navbar /> 
     <Hero /> 
     <EventInfo/>
     <Tickets/>
     <Marcas/>
     <Oradores/>
     <CTA/>
     <Footer/>
    </>
  )
}

export default App
