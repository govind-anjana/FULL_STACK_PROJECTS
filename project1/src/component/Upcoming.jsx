import React from 'react'
import style from './Upcoming.module.css'
function Upcoming() {
    const cardImages=[{img:'https://res.cloudinary.com/drrzakkgo/image/upload/v1744322338/etjssu0hfkxmgpwjf1gn.jpg',title:'𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐌𝐞𝐝𝐢𝐜𝐢𝐧𝐞 & 𝐓𝐨𝐱𝐢𝐜𝐨𝐥𝐨𝐠𝐲',name:'𝘛𝘩𝘪𝘴 𝘱𝘳𝘰𝘨𝘳𝘢𝘮 𝘪𝘴 𝘥𝘦𝘴𝘪𝘨𝘯𝘦𝘥 𝘧𝘰𝘳 F𝘰𝘳𝘦𝘯𝘴𝘪𝘤 𝘱𝘳𝘰𝘧𝘦𝘴𝘴𝘪𝘰𝘯𝘢𝘭𝘴, 𝘳𝘦𝘴𝘦𝘢𝘳𝘤𝘩𝘦𝘳𝘴, 𝘢𝘯𝘥 𝘴𝘵𝘶𝘥𝘦𝘯𝘵𝘴 𝘴𝘦𝘦𝘬𝘪𝘯𝘨 𝘵𝘰 𝘦𝘯𝘩𝘢𝘯𝘤𝘦 𝘵𝘩𝘦𝘪𝘳 𝘬𝘯𝘰𝘸𝘭𝘦𝘥𝘨𝘦 𝘢𝘯𝘥 𝘴𝘬𝘪𝘭𝘭𝘴 𝘪𝘯 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐌𝐞𝐝𝐢𝐜𝐢𝐧𝐞 & 𝐓𝐨𝐱𝐢𝐜𝐨𝐥𝐨𝐠𝐲',
        link:'https://docs.google.com/forms/d/e/1FAIpQLScZ1Ju5j4FfH1ShF14G5PMZcV2LPX-td93Ztra1gBc1POVslw/closedform'
    },{
        img:'https://res.cloudinary.com/drrzakkgo/image/upload/v1744322189/cuzvphcvxnlnz6e6wosl.png',
        title:'Workshop',
        name:'🎓🕵️🔎Join us for the upcoming 1 Day International Workshop on 𝗨𝗻𝗱𝗲𝗿𝘀𝘁𝗮𝗻𝗱𝗶𝗻𝗴 𝗧𝗵𝗲 𝗗𝘆𝗻𝗮𝗺𝗶𝗰𝘀 𝗢𝗳 𝗦𝗲𝘅𝘂𝗮𝗹 𝗔𝘀𝘀𝗮𝘂𝗹𝘁 𝗜𝗻 𝗖𝗹𝗶𝗻𝗶𝗰𝗮𝗹 𝗣𝗿𝗮𝗰𝘁𝗶𝗰𝗲 organized by 𝐀𝐩𝐩𝐥𝐢𝐞𝐝 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐑𝐞𝐬𝐞𝐚𝐫𝐜𝐡 𝐒𝐜𝐢𝐞𝐧𝐜𝐞𝐬, 𝐈𝐧𝐝𝐢𝐚 collaboration with 𝐀.𝐕. 𝐈𝐧𝐬𝐭𝐢𝐭𝐮𝐭𝐞 𝐨𝐟 𝐏𝐚𝐫𝐚𝐦𝐞𝐝𝐢𝐜𝐚𝐥 & 𝐀𝐥𝐥𝐢𝐞𝐝 𝐇𝐞𝐚𝐥𝐭𝐡 𝐒𝐜𝐢𝐞𝐧𝐜𝐞 𝐂𝐨𝐥𝐥𝐞𝐠𝐞, 𝐏𝐮𝐝𝐮𝐜𝐡𝐞𝐫𝐫𝐲.',
        link:'https://docs.google.com/forms/d/e/1FAIpQLSeMpIWzBvq2qP4IaNBds4nXq_J3rWZVlJZyY-9fb78v71-Aqg/viewform'
    }
    ,{
        img:'https://res.cloudinary.com/drrzakkgo/image/upload/v1741458419/w6db5u5rb8ezjkw9qch0.jpg',
        title:'𝐋𝐚𝐛 𝐁𝐚𝐬𝐞𝐝 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐒𝐜𝐢𝐞𝐧𝐜𝐞 𝐈𝐧𝐭𝐞𝐫𝐧𝐬𝐡𝐢𝐩',
        name:'𝐊𝐞𝐲 𝐁𝐞𝐧𝐞𝐟𝐢𝐭𝐬 🕵🏼‍♀️ 𝑴𝒐𝒓𝒕𝒖𝒂𝒓𝒚 𝑽𝒊𝒔𝒊𝒕 + 𝑯𝒂𝒓𝒅𝒄𝒐𝒑𝒚 𝒐𝒇 𝒕𝒉𝒆 𝑰𝒏𝒕𝒆𝒓𝒏𝒔𝒉𝒊𝒑 𝑪𝒆𝒓𝒕𝒊𝒇𝒊𝒄𝒂𝒕𝒆 + 𝑯𝒂𝒓𝒅𝒄𝒐𝒑𝒚 𝒐𝒇 𝒕𝒉𝒆 𝑴𝒐𝒓𝒕𝒖𝒂𝒓𝒚 𝑽𝒊𝒔𝒊𝒕 𝑪𝒆𝒓𝒕𝒊𝒇𝒊𝒄𝒂𝒕𝒆 (𝑷𝒐𝒔𝒕 𝑴𝒐𝒓𝒕𝒆𝒎 𝑷𝒓𝒐𝒄𝒆𝒆𝒅𝒊𝒏𝒈𝒔)',
        link:"https://docs.google.com/forms/d/e/1FAIpQLSdYLeQOkinZed-Ao1N1ndwcYeWtrUSLjheiFu02YcU-XrOYYA/closedform"
    },{
        img:'https://res.cloudinary.com/drrzakkgo/image/upload/v1741458311/zcnophtavvkdvntaysgm.jpg',
        title:'𝗙𝗼𝗿𝗲𝗻𝘀𝗶𝗰 𝗕𝗶𝗼𝗹𝗼𝗴𝘆 𝗮𝗻𝗱 𝗦𝗲𝗿𝗼𝗹𝗼𝗴𝘆',
        name:'𝐀𝐩𝐩𝐥𝐢𝐞𝐝 𝐅𝐨𝐫𝐞𝐧𝐬𝐢𝐜 𝐑𝐞𝐬𝐞𝐚𝐫𝐜𝐡 𝐒𝐜𝐢𝐞𝐧𝐜𝐞𝐬 🇮🇳 invites you to One Month Online Foundation Certificate Course on 𝗙𝗼𝗿𝗲𝗻𝘀𝗶𝗰 𝗕𝗶𝗼𝗹𝗼𝗴𝘆 𝗮𝗻𝗱 𝗦𝗲𝗿𝗼𝗹𝗼𝗴𝘆 🩸🩸🧪🧪 Program Highlights: - Expert instructors with extensive experience - Interactive sessions and case studies - Exclusive online resources and materials - Certificate of completion - Networking opportunities',link:"https://docs.google.com/forms/d/e/1FAIpQLScZ1Ju5j4FfH1ShF14G5PMZcV2LPX-td93Ztra1gBc1POVslw/closedform"
    }]
  return (
    <div className='container'>
       <h1 className={`${style.h1} text-center`}>Upcoming Events</h1>
       {cardImages.map(item=>{
        return(

       <div className={`row border border-1 my-5 mx-2 rounded-2 ${style.card_body}`}>
       <div className={`col-lg-2 col-md-3 ${style.images}`}>
        <img src={`${item.img}`} />
       </div>
        <div className={`col-md-9 p-4 ${style.intro}`}>
            <h4 className='fw-bold '>{item.title}</h4>
            <p>{item.name}</p>
            <a href={item.link} target="_blank"><button className='btn btn-success'> Click Here To Register</button></a>
        </div>
       </div>
        )
       })}
    </div>
  )
}

export default Upcoming
