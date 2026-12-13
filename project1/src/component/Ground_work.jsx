import React from 'react'
import style from './Ground_work.module.css'
function Ground_work() {
    const images=["https://res.cloudinary.com/drrzakkgo/image/upload/v1719122384/iq4hnpjdzok0armyd8qm.jpg","https://i.postimg.cc/FRv3fgS5/Whats-App-Image-2024-04-07-at-11-37-19-AM.jpg","https://i.postimg.cc/FH2jvQsK/Whats-App-Image-2024-04-07-at-11-37-18-AM-1.jpg","https://i.postimg.cc/BvH2QwXB/Whats-App-Image-2024-04-07-at-11-37-18-AM.jpg","https://i.postimg.cc/1tHhJ177/Whats-App-Image-2022-05-23-at-2-26-05-PM.jpg","https://i.postimg.cc/ZKWPbKcZ/Whats-App-Image-2022-05-23-at-2-26-01-PM.jpg","https://i.postimg.cc/ZRsyDwbh/IMG-20220320-WA0036.jpg","https://i.postimg.cc/j2k8HygP/IMG-20210306-WA0001.jpg","https://i.postimg.cc/Pf6FnkXJ/IMG-20210306-WA0004.jpg","https://i.postimg.cc/kXfn2XNm/gd1.jpg","https://i.postimg.cc/59pc3KX5/gd4.jpg","https://i.postimg.cc/c4Jp573p/gd3.jpg","https://i.postimg.cc/vT0pZTJ2/gd2.jpg"]
  return (
    <div className={`container text-center`}>
           <h3 className={`${style.heading} `}>Ground Works And Activities:</h3>
           <div className={` p-md-5 p-4 d-flex justify-content-center flex-wrap bg-dark rounded-5 ${style.card}`}>

           {images.map(item=> 
            <div><img src={item}/></div>
        )}
            </div>
           </div>
  )
}

export default Ground_work
