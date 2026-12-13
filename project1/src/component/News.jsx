import React from 'react'
import style from './News.module.css'
function News() {
  return (
   <div className={`container`}>
          <h3 className={`${style.heading}`}>News and Announcements:</h3>
          <div className={`rounded-1 p-md-5 p-3 d-flex bg-dark ${style.card}`}>
          <div className={`${style.maincard}`}><img src="https://res.cloudinary.com/drrzakkgo/image/upload/v1712558310/iyoxjqrcuraflwjnhkri.jpg"/>
          <div>
        <div className={`${style.card_body}`}><h5 className={`${style.card_title}`}>Our Services</h5> <p className={`${style.card_text}`}>We are here to offer a variety of services. Contact us for in-depth details and discussions.</p></div>

          </div>
          </div>
          <div className={`${style.maincard}`} style={{height:'450px'}}><img src="https://i.postimg.cc/nrXrJRbq/Untitled-design.gif" style={{height:'50%'}}/>
          <div>
        <div className={`${style.card_body}`}><h5 className={`${style.card_title}`}>Course 01: Introduction to Forensic Sciences</h5> <p className={`${style.card_text}`}>In this udemy video course, you get all the important and useful videos or information regarding kicking off your career in the field of the forensic world.</p></div>

          </div>
          </div>
          <div className={`${style.maincard}`} style={{height:'580px'}}><img src="https://i.postimg.cc/nzXtXkZq/Whats-App-Image-2022-05-26-at-5-37-36-PM-1.jpg"/>
          <div>
        <div className={`${style.card_body}`}><h5 className={`${style.card_title}`}>Forensic Science Internship</h5> <p className={`${style.card_text}`}>Finally, the most awaited event of AFRS is about to begin where you can feel, learn and earn the value of forensic knowledge.</p></div>
          </div>
          </div>
          <div className={`${style.maincard}`}><img src="	https://i.postimg.cc/6p1pMJP2/coun.jpg"/>
          <div>
        <div className={`${style.card_body}`} ><h5 className={`${style.card_title}`}>College Admission Fest</h5> <p className={`${style.card_text}`}>You know your future depend on your choice so here we provide you some guidance.</p></div>

          </div>
          </div>
          <div className={`${style.maincard}`}><img src="https://i.postimg.cc/T3PPjYtv/cc.jpg"/>
          <div>
        <div className={`${style.card_body}`}><h5 className={`${style.card_title}`}>Medical College Counselling</h5> <p className={`${style.card_text}`}>Don't know which college is good for you, don't worry we are here to help you.</p></div>

          </div>
          </div>
          <div className={`${style.maincard}`}><img src="https://i.postimg.cc/Pryx88zM/book.jpg"/>
          <div>
        <div className={`${style.card_body}`}><h5 className={`${style.card_title}`}>AFRS forensic HandBook</h5> <p className={`${style.card_text}`}>In this book you get to know about evrything which needed to start your career in FS field.</p></div>

          </div>
          </div>
         
            </div>
          </div>
  )
}

export default News