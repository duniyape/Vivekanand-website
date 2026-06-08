import React from 'react'
import { Routes, Route } from "react-router-dom";
import Home from './components/pages/Home'
import AboutPage from './components/otherpages/AboutPage';
import Ba from './components/otherpages/Ba';
import Bsc from './components/otherpages/Bsc';
import Contactus from './components/otherpages/Contactus';
import Currier from './components/otherpages/Currier';
import Diploma from './components/otherpages/Diploma';
import Gallery from './components/otherpages/Gallery';
import Iti from './components/otherpages/Iti';
import Location from './components/otherpages/Location';
import Navbar from './components/pages/Navbar';
import Footer from './components/pages/Footer';
import Privacy from './components/otherpages/Privacy';
import Terms from './components/otherpages/Terms';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<><Navbar/><AboutPage /><Footer/></>} />
      <Route path="/ba" element={<><Navbar/><Ba /><Footer/></>} />
      <Route path="/bsc" element={<><Navbar/><Bsc /><Footer/></>} />
      <Route path="/contact" element={<><Navbar/><Contactus /><Footer/></>} />
      <Route path="/currier" element={<><Navbar/><Currier /><Footer/></>} />
      <Route path="/diploma" element={<><Navbar/><Diploma /><Footer/></>} />
      <Route path="/gallery" element={<><Navbar/><Gallery /><Footer/></>} />
      <Route path="/iti" element={<><Navbar/><Iti /><Footer/></>} />
      <Route path="/location" element={<><Navbar/><Location /><Footer/></>} />
      <Route path="/policy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
    </Routes>
  )
}

export default App