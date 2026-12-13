import React from 'react'
import style from './Ongoing.module.css'
function Ongoing() {
  const cardImages=[{
    img:'https://res.cloudinary.com/drrzakkgo/image/upload/v1739603076/c60o8edrfbvoirgin4n1.jpg',
   title:'𝘼𝙙𝙫𝙖𝙣𝙘𝙚 𝙉𝙚𝙩𝙬𝙤𝙧𝙠𝙞𝙣𝙜 𝙖𝙣𝙙 𝘾𝙮𝙗𝙚𝙧 𝙎𝙚𝙘𝙪𝙧𝙞𝙩𝙮🧪🧪💊',
    name:'𝗔.𝗙.𝗥.𝗦 invites enthusiastic learners to learn and gain the depth knowledge of the Advanced Networking & Cyber Security with hands on practical knowledge 📝 🕵🏻‍♂️ at the One Month Online Training Programme. Grab this golden opportunity ✨✨✨'
  },{
    img:'https://res.cloudinary.com/drrzakkgo/image/upload/v1739602276/hri35e68z2idlv2oujm6.png',
    title:'𝗙𝗼𝗿𝗲𝗻𝘀𝗶𝗰 𝗖𝗵𝗲𝗺𝗶𝘀𝘁𝗿𝘆 𝗮𝗻𝗱 𝗧𝗼𝘅𝗶𝗰𝗼𝗹𝗼𝗴𝘆 🧪🧪💊',
    name:"𝘛𝘩𝘪𝘴 𝘱𝘳𝘰𝘨𝘳𝘢𝘮 𝘪𝘴 𝘥𝘦𝘴𝘪𝘨𝘯𝘦𝘥 𝘧𝘰𝘳 F𝘰𝘳𝘦𝘯𝘴𝘪𝘤 𝘱𝘳𝘰𝘧𝘦𝘴𝘴𝘪𝘰𝘯𝘢𝘭𝘴, 𝘳𝘦𝘴𝘦𝘢𝘳𝘤𝘩𝘦𝘳𝘴, 𝘢𝘯𝘥 𝘴𝘵𝘶𝘥𝘦𝘯𝘵𝘴 𝘴𝘦𝘦𝘬𝘪𝘯𝘨 𝘵𝘰 𝘦𝘯𝘩𝘢𝘯𝘤𝘦 𝘵𝘩𝘦𝘪𝘳 𝘬𝘯𝘰𝘸𝘭𝘦𝘥𝘨𝘦 𝘢𝘯𝘥 𝘴𝘬𝘪𝘭𝘭𝘴 𝘪𝘯 𝗙𝗼𝗿𝗲𝗻𝘀𝗶𝗰 𝗖𝗵𝗲𝗺𝗶𝘀𝘁𝗿𝘆 𝗮𝗻𝗱 𝗧𝗼𝘅𝗶𝗰𝗼𝗹𝗼𝗴𝘆. Program Highlights: - Expert instructors with extensive experience - Interactive sessions and case studies - Exclusive online resources and materials - Certificate of completion - Networking opportunities"
  }]
  return (
      <div className='container'>
           <h1 className={`${style.h1} text-center`}>Ongoing Events</h1>
           {cardImages.map(item=>{
            return(
    
           <div className={`row border border-1  my-5 mx-2 rounded-2 ${style.card_body}`}>
           <div className={`col-lg-2 col-md-3 ${style.images}`}>
            <img src={`${item.img}`} />
           </div>
            <div className={`col-md-9 p-4 ${style.intro}`}>
                <h4 className='fw-bold'>{item.title}</h4>
                <p>{item.name}</p>
            </div>
           </div>
            )
           })}
        </div>
  )
}

export default Ongoing