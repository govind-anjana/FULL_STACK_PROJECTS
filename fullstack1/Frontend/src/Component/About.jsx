
import React from "react";
import { useNavigate } from "react-router-dom";

function About() {
    const navigate=useNavigate()
  return (
    <div className="container mt-5">
      <h1>About Us</h1>
      <p>Learn more about our company and mission.</p>
      <button className="btn btn-primary" onClick={()=>navigate("/")}>Home Page</button>
    </div>
  );
}
export default About;
