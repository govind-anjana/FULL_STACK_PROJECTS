import React from 'react'
import style from './Achievements.module.css'
function Achievements() {
  const arrImage=["https://res.cloudinary.com/drrzakkgo/image/upload/v1714632921/alobwln698py7mvurxc6.jpg","https://i.postimg.cc/h40C8MKG/Whats-App-Image-2024-04-07-at-11-31-13-AM.jpg","https://i.postimg.cc/Hn3BpW6M/Whats-App-Image-2024-04-07-at-11-31-12-AM-1.jpg","https://i.postimg.cc/NffddT0k/Whats-App-Image-2024-04-07-at-11-31-12-AM.jpg"
    ,"https://i.postimg.cc/MpndSSVc/Whats-App-Image-2024-04-07-at-11-31-11-AM.jpg","https://i.postimg.cc/TY7CFwLM/Whats-App-Image-2024-04-07-at-11-31-11-AM-1.jpg","https://res.cloudinary.com/drrzakkgo/image/upload/v1704023833/a0nznmj0kpsnwx8beai6.jpg","https://res.cloudinary.com/drrzakkgo/image/upload/v1702785728/fkeep8zl6cdljpkwodss.jpg","https://res.cloudinary.com/drrzakkgo/image/upload/v1696922766/xro6akbej6ujnpjjclub.jpg","https://res.cloudinary.com/drrzakkgo/image/upload/v1683895696/yemzv9vreyigo2hibioo.png","https://res.cloudinary.com/drrzakkgo/image/upload/v1683895648/gqcffmxx1suk0bnns1r4.png","https://i.postimg.cc/gJsSP6Fd/Whats-App-Image-2023-04-12-at-1-23-53-AM.jpg",
    "https://i.postimg.cc/X70gZvVk/Whats-App-Image-2022-12-22-at-2-35-39-PM.jpg","https://i.postimg.cc/8PBmLVcQ/Whats-App-Image-2022-12-22-at-2-29-41-PM.jpg","https://i.postimg.cc/SxgLt7cg/Whats-App-Image-2022-12-22-at-2-29-42-PM.jpg","https://i.postimg.cc/nVmkcmtL/Whats-App-Image-2022-12-22-at-2-35-49-PM.jpg"]
  return (
    <div className='container'>
      <h2 className={`${style.about_h2}`}>Who we are and why we are...?</h2>
      <p className={`${style.about_p} py-5`}>
      "Applied Forensic Research Sciences is registered under the Madhya Pradesh Society Registration Act 1973 and the Ministry of Micro, Small & Medium Enterprises (MSME), Government of India. The organization shares relevant knowledge on Forensic Science, Cyber Crime, Cyber Security, Forensic Laws, and all disciplines within Forensic Sciences, promoting awareness of crime prevention.<br/><br/>

      The organization conducts beneficial international and national conferences, webinars, student skills development programs, national workshops, ambassador programs, and crash courses on various forensic science topics. AFRS delivers valuable knowledge to society regarding cyber crime and forensic science. Students and the general public can read and learn from the scientific research papers, books, and articles published by AFRS."
      </p>
      <div className={`${style.mission}`}>
      <h3>Mission</h3>
      <p className={`${style.about_p} py-5`}>"We aim to provide individuals with comprehensive knowledge of Forensic Science, raising awareness among the general public about the various types of crimes occurring globally. We seek to establish a collaborative framework that fosters interaction and idea-sharing among academics, industries, and other stakeholders. Additionally, we strive to instill ethical values and promote a scientific mindset in individuals"</p>
      </div>
      <div className={`${style.vision}`}>
      <h3>Vision:</h3>
      <p className={`${style.about_p} py-5`}>"We provide high-quality resources, education, training, and consultancy to help individuals achieve their long- and short-term goals. This is our small contribution to the country and the world, addressing the critical shortage of Forensic Experts. During the pandemic, the AFRS team remained committed to this vision by raising awareness, providing study materials, and organizing events such as webinars and crash courses to ensure continuous learning for everyone."</p>
      </div>
     <hr/>
     <div className={`${style.partners} text-center py-4`}>
      <h3>Our Partners</h3>
      <img src="https://www.appliedforensicresearchsciences.in/static/media/achivementsBanner.0e393f48590d2b56e58a.jpg" />
      <section className={`row p-4 my-5 ${style.section}`}>
    <div className='col-sm-6 col-md-4 col-lg-3' ><img src="https://res.cloudinary.com/drrzakkgo/image/upload/v1735581873/uasga7smdnxsap0illyo.jpg" /></div>
    <div className='col-sm-6 col-md-4 col-lg-3' style={{height:'370px'}}><img src="https://res.cloudinary.com/drrzakkgo/image/upload/v1735581844/mwjyqfpi3pbgorwekxlw.jpg"/></div>
    <div className='col-sm-6 col-md-4 col-lg-3' style={{height:'400px'}}><img src="https://res.cloudinary.com/drrzakkgo/image/upload/v1735581768/im79puznzoukazmfsfet.jpg"/></div>
    <div className='col-sm-6 col-md-4 col-lg-3'><img src="https://res.cloudinary.com/drrzakkgo/image/upload/v1727613505/pmdyxqegdwz0xcyvedbt.jpg"/></div>
      {
        arrImage.map(item=> <div className='col-sm-6 col-md-4 col-lg-3'><img src={`${item}`}/></div>
        )
      }
      <div className='col-sm-6 col-md-4 col-lg-3' style={{height:'260px'}} ><img src="https://i.postimg.cc/4NbprmL0/Whats-App-Image-2022-12-22-at-1-59-21-PM-1.jpg" /></div>
      <div className='col-sm-6 col-md-4 col-lg-3' style={{height:'370px'}}><img src="https://i.postimg.cc/PrMqFLVX/IMG-20220202-WA0004.jpg"/></div>
      <div className='col-sm-6 col-md-4 col-lg-3' style={{height:'370px'}}><img src="https://i.postimg.cc/PrHx4b4V/IMG-20220313-WA0001.jpg"/></div>
    
      </section>
     </div>
    </div>
  )
}

export default Achievements
