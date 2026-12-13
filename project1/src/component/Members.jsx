import React from "react";
import "./member.css";
function Members() {
  const Membersname = [
    {
      img: "https://i.postimg.cc/vm1NwLWv/Megha-Jain.jpg",
      name: "Ms. Megha Jain",
    },
    {
      img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1685854603/dtu64t9nnmwps1yjclex.jpg",
      name: "Dr. Nirali Patel",
    },
    {
      img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1695794192/gqpfi5qokz7hfqk6ufml.jpg",
      name: "Ms. Harshita Toshniwal",
    },
    {
      img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1695794256/gfb2m0wab1tfq39xe6g3.jpg",
      name: "Mrs. Nandini Katare",
    },
    {
      img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1695794328/njnm3esomduwtubawz7n.jpg",
      name: "Ms. Srividhya Ganapathyraman",
    },
    {
      img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1695794404/hkmyrbteyl0zclz3hgtv.jpg",
      name: "Ms. Vaishnavi Sawant",
    },
    {
      img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1695794476/lxytwdxeyoprxectwrgb.jpg",
      name: "Mr. Calil Makhoul",
    },
    {
      img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1695794524/wwpysyulbn2giuobbhkd.jpg",
      name: "Dr. Deep Prakash Parasar",
    },
    {
      img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1729183762/il4qrtekn5iawuitvp9l.jpg",
      name: "Mrs. Poonam Yadav",
    },
    {
      img: "https://res.cloudinary.com/drrzakkgo/image/upload/v1729183858/ta1gqzmkf9wsswfrdqyi.jpg",
      name: "Ms. Ayushi Mittal",
    },
  ];
  return (
    <div className="container p-md-4 p-2 text-center">
      <img
        src="	https://www.appliedforensicresearchsciences.in/static/media/memHeader.06eadfca61ceda8d85a9.png "
        
        style={{
          width: "90%",
          margin: "1rem",
          boxShadow:
            " rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px",
        }}
      />
      <div className="d-flex justify-content-center member p-3">
          {Membersname.map((item,index)=>
        <div className="card_content">
        <img src={item.img} />
          <div className="media">
            <p>{item.name}</p>
          </div>
        </div>
          )}
        </div>
        <div className="mx-md-5">
        <img src="https://www.appliedforensicresearchsciences.in/static/media/thank.d07445eb0ae7cea0aaa6.webp"  
        style={{
          width: "90%",
          margin: "1rem",
          boxShadow:
            " rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px",
        }}/>
        </div>
      </div>
   
  );
}

export default Members;
