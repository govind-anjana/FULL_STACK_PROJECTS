import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import RegisterForm from './Component/Register'
import RegisterForm1 from './Component/Register1'
import Login from './Component/Login'
import AllData from './Component/AllData'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <RegisterForm/> */}
    <RegisterForm1/>
    <Login/>
    <AllData/>
    </>
  )
}

export default App
