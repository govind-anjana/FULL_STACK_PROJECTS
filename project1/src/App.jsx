import { useState } from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import "bootstrap/dist/css/bootstrap.min.css"; 
import './App.css'
import Header from './component/Header';
import Mains from './component/Mains';
import Explore from './component/Explore';
import Whyjoin from './component/Whyjoin';
import News from './component/News';
import Ground_work from './component/Ground_work';
import Footer from './component/Footer';
import ScrollProgressBar from './component/ScrollProgressBar';
import Navbar from './component/Navbar';
import Store from './component/Store';
import Home from './component/Home';
import Services from './component/Services';
import Contact from './component/Contact';
import Archievements from './component/Achievements'
import Upcoming from './component/Upcoming';
import Ongoing from './component/Ongoing';
import Completed from './component/Completed';
import Elibrary from './component/E-library';
import Research from './component/Research';
import Articles from './component/Articles';
import Founders from './component/Founders';
import Advisor from './component/Advisor';
import Members from './component/Members';
import Volunteers from './component/Volunteers';
import MCQ from './component/MCQ';
import McqTest from './component/McqText';


function App() {
 

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <ScrollProgressBar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/store" element={<Store/>} />
        <Route path="/our-services" element={<Services/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/archievements" element={<Archievements/>} />
        <Route path="/upcoming-events" element={<Upcoming/>} />
        <Route path="/ongoing-events" element={<Ongoing/>} />
        <Route path="/completed-events" element={<Completed/>} />
        <Route path="/Mcqs" element={<MCQ/>} />
        <Route path="/McqTest/:id" element={<McqTest/>} />
        <Route path="/eLibrary" element={<Elibrary/>}/>
        <Route path="/researchPapers" element={<Research/>}/>
        <Route path='/articles' element={<Articles/>}/>
        <Route path='/founders' element={<Founders/>}/>
        <Route path='/members' element={<Members/>}/>
        <Route path='/volunteers' element={<Volunteers/>}/>
        <Route path='/advisor-committee' element={<Advisor/>}/>
      </Routes>
    </BrowserRouter>
    {/* <Header/> */} 
    <Footer/>
    </>
  )
}

export default App
