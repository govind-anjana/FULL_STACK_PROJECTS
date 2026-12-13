import React from "react";
import "./Services.css";
function Services() {
  const myname = {
    color: " #f05454",
    fontSize: "2.5em",
    textShadow: "2px 2px 4px #000",
  };
  return (
    <div className="container services">
      <h3 style={myname}>Our Services for Humanity</h3>
      <div className="box my-4">
        <img
          src="	https://www.appliedforensicresearchsciences.in/static/media/unnamed.95a12afd0b1d41996816.png"
          alt="Forensic Education &amp; Training"
        />
        <div className="my-5 boxnames">
          <h2
            className="text-center"
            style={{ color: " rgb(255, 255, 255)" }}
          >
            Forensic Education &amp; Training
          </h2>
          <ul>
            <li>
              <span style={{ color:' rgb(255, 79, 121)'}}>
                1. Forensic Science Program:
              </span>{" "}
              Explore the fundamentals of forensic science.
            </li>
            <li>
              <span style={{ color:' rgb(174, 99, 228)'}}>
                2. Training Online:
              </span>{" "}
              Learn forensic skills through virtual training programs.
            </li>
            <li>
              <span style={{ color:' rgb(103, 183, 209)'}}>
                3. Training Lab-Based:
              </span>{" "}
              Hands-on experience in a forensic lab setting.
            </li>
            <li>
              <span style={{ color: 'rgb(248, 159, 30)'}}>
                4. Internship Online:
              </span>{" "}
              Participate in internships to gain virtual experience.
            </li>
            <li>
              <span style={{ color: 'rgb(104, 167, 56)'}}>
                5. Internship Lab-Based:
              </span>{" "}
              Apply your knowledge in real forensic labs.
            </li>
            <li>
              <span style={{ color:' rgb(0, 80, 160)'}}>
                6. Professional &amp; Foundation Courses:
              </span>{" "}
              Courses designed for professional growth in forensic science.
            </li>
          </ul>
        </div>
      </div>
      <h2 style={{color:' rgb(31, 31, 31)',fontSize:'2rem', textShadow: "2px 2px 4px #000",fontWeight:'bold'}}>Cases and Work Gallery</h2>
    </div>
  );
}

export default Services;
