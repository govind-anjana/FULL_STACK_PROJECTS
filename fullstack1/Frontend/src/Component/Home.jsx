// src/pages/Home.js
import React from "react";
import { useLocation } from "react-router-dom";

function Home() {
  const location=useLocation();
  return (
    <div className="container mt-5">
      <h1>Welcome to the Home Page </h1>
      <h3>WelCome : {location.state}</h3>
      <p>This is a simple homepage built with React and Bootstrap.</p>
    </div>
  );
}
export default Home;
