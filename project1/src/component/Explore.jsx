import React from 'react'
import style from './Explore.module.css'
import {useNavigate,Link} from 'react-router-dom'
function Explore() {
  const navigate=useNavigate()
  return (
    <div className={`container text-center m-md-5 m-2 p-md-5 p-3 ${style.design}`}>
      <h3 className={`${style.heading}`}>Explore Our Society</h3>
      <p className={`${style.text} px-md-5 p-2`}>Dive deeper into the world of Forensic Science. Develop essential skills such as team management, decision-making, communication, self-confidence, productivity, and leadership. Engage in hands-on mini-projects and research activities.</p>
      <Link to="archievements"><button className={`btn btn-dark btn-lg`}>Explore</button></Link>
    </div>
  )
}

export default Explore
