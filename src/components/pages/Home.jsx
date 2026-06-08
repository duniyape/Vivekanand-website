import React from 'react'
import Navbar from './Navbar'

import Header from './Header'
import About from './About'
import Contact from './Contact'
import Footer from './Footer'
import Institute from './Institute'
const Home = () => {
  return (
    <div>
         <Navbar/>
      <Header/>
      <Institute/>
      <About/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default Home