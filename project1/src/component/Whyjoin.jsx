import React from 'react'
import style from './Whyjoin.module.css'
function Whyjoin() {
  const imageCard1=[
    "17.49e8230c941e7a9c750d.jpg","16.9cc2b16db8b519454d33.jpg","7.33238623f04c9c8b6ef5.png","15.4201f1e744e89ab87d4d.jpg","14.597d4a44b6c7e762fab7.jpg","3.c54b8235d998cb3a92a8.png","12.aa4b15e04c55e1fe73a6.jpg","8.bf4c802430ee87d178c2.jpg","5.53bf9f52334211a6696a.jpg","4.075a28beed2f0bfe1be3.jpg",];
  const imageCard2=[
      "9.330b3f659642c9ffd8f5.jfif","13.6bb868de8d4bfa7950b0.png","10.d1da9766977b7d9c7bb1.jpeg","2.fe3449559741e573cf66.jfif","11.e9400814cee8b2ea27b1.jpg","6.5f8619a8c86bbb86872a.jfif","1.40ac5eec7a6be93a9a09.jfif","18.93519706fb770e7b97d2.jpg"

  ]
  return (
    <div className={`container text-center`}>
        <h3 className={`${style.heading} `}>Why Join Us :</h3>
        <div className={` p-md-5 p-4 d-flex justify-content-center align-items-center flex-wrap ${style.card}`}>
        {imageCard1.map(item=> 
            <div><img src={`https://www.appliedforensicresearchsciences.in/static/media/${item}`}/></div>
        )}
        {imageCard2.map(item=> 
            <div style={{height:'150px',padding:'10px 2px'}}><img src={`https://www.appliedforensicresearchsciences.in/static/media/${item}`}/></div>
        )}
           
        </div>
    </div>
  )
}

export default Whyjoin