import React from 'react'
import style from './Footer.module.css';
import {FaFacebook} from 'react-icons/fa'
import {FaInstagram, FaLinkedin ,FaYoutube ,FaTelegram  } from 'react-icons/fa6'
function Footer() {
  return (
    <div className={`p-4 mt-md-5 mt-3 d-sm-flex justify-content-between  flex-wrap ${style.footerWork}`} style={{backgroundColor: 'rgb(187, 192, 196)', padding: '0px'}}>
     <div><h3>Our Location</h3>
     <span>&nbsp;</span>
     <p>8/1 2nd floor, Moti Tabela,<br/>
Near Collectorate office, Indore,<br/>
Madhya Pradesh, India<br/>
afrsciences@gmail.com<br/>
Mob No: 99266 92487</p>
<img src="https://images.dmca.com/Badges/dmca_protected_1_120.png?ID=ddb58975-5747-4c63-8c14-7042294dbb76" style={{width:'120px', height:'55px'}}/><br/>
<div className={`d-flex justify-content-between align-items-center w-100 py-4 ${style.social}`}>
    <a href=""><button><FaFacebook /></button></a>
    <a href=""><button><FaInstagram /></button></a>
    <a href=""><button><FaLinkedin /></button></a>
    <a href=""><button><FaYoutube /></button></a>
    <a href=""><button><FaTelegram /></button></a>
     
</div>
</div>
     <div className={`${style.content}`}>
     <h3>Useful Links</h3>
     <span>&nbsp;</span>
     <a href="">Home</a>
     <a href="">Blog</a>
     <a href="">About Us</a>
     <a href="">Contact Us</a>
     <a href="">Privacy Policy</a>
     </div>
     <div className={`${style.content}`}>
     <h3>What We Offer</h3>
     <span>&nbsp;</span>
     <a href="">Online Videos</a>
     <a href="">Events</a>
     <a href="">MCQs</a>
     <a href="">Competitions</a>
     </div>
     <div className={`${style.content}`}>
     <h3>Our Newsletter</h3>
     <span>&nbsp;</span>
     <p>Always Stay Updated</p>
     <input type="text" className='px-3 py-2 rounded-2' style={{width:'300px',outline:'none'}} placeholder='username@gmail.com'/><br/>
     <button className='btn btn-primary btn-lg w-50 my-3'>Send</button>
     </div>
     
    </div>
  )
}

export default Footer
