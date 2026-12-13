import React, { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

function Header() {
  const [name1,setName1]=useState("");
  useEffect(()=>{
      const names=localStorage.getItem("username");
      setName1(names);
  },[])
  return (
    <div className="container-fluid d-flex flex-wrap bg-info ">
      {" "}
      <ul className="nav me-auto text-white">
        {" "}
        <li className="nav-item">
          <Link
            to="/"
            className="nav-link link-body-emphasis px-2 active"
            aria-current="page"
          >
            Home
          </Link>
        </li>{" "}
        <li className="nav-item">
          <Link to="/Features" className="nav-link link-body-emphasis px-2">
            Features
          </Link>
        </li>{" "}
        <li className="nav-item">
          <a href="#" className="nav-link link-body-emphasis px-2">
            Pricing
          </a>
        </li>{" "}
        <li className="nav-item">
          <Link to="/alldata" className="nav-link link-body-emphasis px-2">
           All Datas
          </Link>
        </li>{" "}
        <li className="nav-item">
          <Link to="/about" className="nav-link link-body-emphasis px-2">
            About
          </Link>
        </li>{" "}
      </ul>{" "}
      <ul className="nav">
      <li>{name1}</li>
        {" "}
        <li className="nav-item">
          <Link  to="/login" className="nav-link link-body-emphasis px-2">
            Login
          </Link>
        </li>{" "}
        <li className="nav-item">
          <Link to="/signup" className="nav-link link-body-emphasis px-2 ">
            Sign up
          </Link>
        </li>{" "}
      </ul>{" "}
    </div>
  );
}
export default Header;
