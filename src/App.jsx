import { useState } from 'react'
import Nav from './components/Nav'
import Sliders from './components/Sliders'
import Production from './components/Production'
import Genre from './components/Genre'
import Footer from './components/Footer'


function App() {
  return(  
  <div className='w-screen h-fit bg-[#111]'>
   <Nav/>
   <Sliders />
   <Production/>
    <Genre/>
    <Footer/>
  </div>
  )
}

export default App
