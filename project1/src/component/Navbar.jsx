import React, { useState, useReducer } from "react";
import "./Navbar.css";
import { FaTimes, FaBars, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { Link } from "react-router-dom";

// Reducer for managing dropdown states
const dropdownReducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE_EVENTS":
      return { ...state, showEvents: !state.showEvents, showStudyMaterials: false, showAboutAFRS: false };
    case "TOGGLE_STUDY_MATERIALS":
      return { ...state, showStudyMaterials: !state.showStudyMaterials, showEvents: false, showAboutAFRS: false };
    case "TOGGLE_ABOUT_AFRS":
      return { ...state, showAboutAFRS: !state.showAboutAFRS, showEvents: false, showStudyMaterials: false };
    default:
      return state;
  }
};

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownState, dispatch] = useReducer(dropdownReducer, {
    showEvents: false,
    showStudyMaterials: false,
    showAboutAFRS: false,
  });

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
    // Close all dropdowns when sidebar is toggled
    dispatch({ type: "CLOSE_ALL" });
  };

  // Function to close the navbar when a link is clicked
  const closeNavbar = () => {
    setIsOpen(false); // This will close the sidebar
    dispatch({ type: "CLOSE_ALL" }); // This will close any open dropdowns
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <img
          src="https://www.appliedforensicresearchsciences.in/static/media/logo.ef0fed08cf16761e6311.png"
          alt="loading"
        />
        <span>applied forensic research sciences</span>
      </div>

      <div className="menu-icon" onClick={toggleSidebar}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      <ul className={`${isOpen ? "nav-links open" : "nav-links"} mainul`}>
        <li>
          <Link to="/" onClick={closeNavbar}>Home</Link>
        </li>
        <li>
          <a
            href="https://appliedforensicresearchscience.blogspot.com/"
            target="_blank"
            rel="noreferrer"
            onClick={closeNavbar}
          >
            Blog's
          </a>
        </li>
        <li>
          <Link to="/store" onClick={closeNavbar}>Store</Link>
        </li>

        {/* Events Dropdown */}
        <li style={{ position: "relative" }}>
          <button
            onClick={() => dispatch({ type: "TOGGLE_EVENTS" })}
            className="event-toggle"
          >
            Events {dropdownState.showEvents ? <FaChevronUp /> : <FaChevronDown />}
          </button>
          {dropdownState.showEvents && (
            <ul className="event-dropdown">
              <li>
                <Link
                  to="/upcoming-events"
                  onClick={() => { dispatch({ type: "TOGGLE_EVENTS" }); closeNavbar(); }}
                >
                  Upcoming Events
                </Link>
              </li>
              <li>
                <Link to="/ongoing-events" onClick={() => { dispatch({ type: "TOGGLE_EVENTS" }); closeNavbar(); }}>
                  Ongoing Events
                </Link>
              </li>
              <li>
                <Link
                  to="/completed-events"
                  onClick={() => { dispatch({ type: "TOGGLE_EVENTS" }); closeNavbar(); }}
                >
                  Completed Events
                </Link>
              </li>
            </ul>
          )}
        </li>

        <li>
          <Link to="/our-services" onClick={closeNavbar}>Services</Link>
        </li>
        <li>
          <Link to="/Mcqs" onClick={closeNavbar}>Quiz Text</Link>
        </li>

        {/* Study Materials Dropdown */}
        <li style={{ position: "relative" }}>
          <button
            onClick={() => dispatch({ type: "TOGGLE_STUDY_MATERIALS" })}
            className="event-toggle"
          >
            Study Materials {dropdownState.showStudyMaterials ? <FaChevronUp /> : <FaChevronDown />}
          </button>
          {dropdownState.showStudyMaterials && (
            <ul className="event-dropdown">
              <li>
                <Link to="/eLibrary" onClick={() => { dispatch({ type: "TOGGLE_STUDY_MATERIALS" }); closeNavbar(); }}>
                  E-Library
                </Link>
              </li>
              <li>
                <a
                  href="https://appliedforensicresearchscience.blogspot.com/search/label/practical"
                  target="_blank"
                  onClick={() => { dispatch({ type: "TOGGLE_STUDY_MATERIALS" }); closeNavbar(); }}
                >
                  Partical Leading
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/channel/UCXvAKj7xDgXaBPOkG-wJKiw"
                  target="_blank"
                  onClick={() => { dispatch({ type: "TOGGLE_STUDY_MATERIALS" }); closeNavbar(); }}
                >
                  Online Video
                </a>
              </li>
              <li>
                <a
                  href="https://www.udemy.com/course/afrs-e-learning-courcse/?kw=introduction+to+forens&src=sac&couponCode=NVDIN35"
                  target="_blank"
                  onClick={() => { dispatch({ type: "TOGGLE_STUDY_MATERIALS" }); closeNavbar(); }}
                >
                  Online Course
                </a>
              </li>
              <li>
                <Link to="/researchPapers" onClick={() => { dispatch({ type: "TOGGLE_STUDY_MATERIALS" }); closeNavbar(); }}>
                Published Papers
                </Link>
              </li>
              <li>
                <Link to="/articles" onClick={() => { dispatch({ type: "TOGGLE_STUDY_MATERIALS" }); closeNavbar(); }}>
                  Articles
                </Link>
              </li>
              <li>
                <a
                  href="https://appliedforensicresearchscience.blogspot.com/search/label/short%20note/"
                  target="_blank"
                  onClick={() => { dispatch({ type: "TOGGLE_STUDY_MATERIALS" }); closeNavbar(); }}
                >
                  Short Notes
                </a>
              </li>
              <li>
                <a
                  href="https://appliedforensicresearchscience.blogspot.com/search/label/case%20study"
                  target="_blank"
                  onClick={() => { dispatch({ type: "TOGGLE_STUDY_MATERIALS" }); closeNavbar(); }}
                >
                  Case Studies
                </a>
              </li>
              <li>
                <a
                  href="https://www.slideshare.net/RakeshMia"
                  target="_blank"
                  onClick={() => { dispatch({ type: "TOGGLE_STUDY_MATERIALS" }); closeNavbar(); }}
                >
                 PPT's
                </a>
              </li>
            </ul>
          )}
        </li>

        {/* About AFRS Dropdown */}
        <li style={{ position: "relative" }}>
          <button
            onClick={() => dispatch({ type: "TOGGLE_ABOUT_AFRS" })}
            className="event-toggle"
          >
            About AFRS {dropdownState.showAboutAFRS ? <FaChevronUp /> : <FaChevronDown />}
          </button>
          {dropdownState.showAboutAFRS && (
            <ul className="event-dropdown">
              <li>
                <Link to="/archievements" onClick={() => { dispatch({ type: "TOGGLE_ABOUT_AFRS" }); closeNavbar(); }}>
                  AFRS and its Achievements
                </Link>
              </li>
              <li>
                <Link to="/founders" onClick={() => { dispatch({ type: "TOGGLE_ABOUT_AFRS" }); closeNavbar(); }}>
                  Founders
                </Link>
              </li>
              <li>
                <Link to="/members" onClick={() => { dispatch({ type: "TOGGLE_ABOUT_AFRS" }); closeNavbar(); }}>
                  Members
                </Link>
              </li>
              <li>
                <Link to="/volunteers" onClick={() => { dispatch({ type: "TOGGLE_ABOUT_AFRS" }); closeNavbar(); }}>
                  Volunteers
                </Link>
              </li>
            </ul>
          )}
        </li>

        <li>
          <Link to="/contact" onClick={closeNavbar}>Contact Us</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
