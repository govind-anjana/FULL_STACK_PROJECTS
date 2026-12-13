import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Headers from './Component/Header'
import 'bootstrap/dist/css/bootstrap.min.css'
import Footer from './Component/Footer'
import SignUps from './Component/SignPage'
import {BrowserRouter,Routes,Route, Outlet} from 'react-router-dom'
import Home from './Component/Home'
import Login from './Component/Login'
import About from './Component/About'
import AllData from './Component/AllData'
// import './App.css'

function App() {

  return (
    <>
  <BrowserRouter>
      <Headers/>
    <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/about' element={<About/>}/>
    <Route path='/alldata' element={<AllData/>}/>
    <Route path='/SignUp' element={<SignUps/>}/>
    <Route path='/Login' element={<Login/>}/>
    </Routes>
    {/* <Outlet/> */}
  </BrowserRouter>
      {/* <SignUps/>   */}
      <Footer/>
    </>
  )
}

export default App
