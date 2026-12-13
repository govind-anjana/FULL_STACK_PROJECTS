import React, { useEffect, useState } from "react";
import {GoMoveToTop } from 'react-icons/go'
const ScrollProgressBar = () => {
  const [scrollPercent, setScrollPercent] = useState(0);

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const scrollHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (scrollTop / scrollHeight) * 100;
    setScrollPercent(scrolled);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth" // ✅ Smooth scrolling!
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        style={{
          position: "sticky",
          top: 90,
          left: 0,
          height: "6px",
          width: `${scrollPercent}%`,
          backgroundColor: "red",
          zIndex: 9999,
          transition: "width 0.2s ease"
        }}
      />

      {/* Scroll to Top Button */}
      {scrollPercent >= 15 && (
        <button
          onClick={scrollToTop}
          style={{
            position: "fixed",
            bottom: "30px",
            right: "30px",
            backgroundColor: "#FFD700",
            color: "#000",
            border: "none",
            borderRadius: "5px",
            padding: "6px 12px",
            fontWeight: "bolder",
            cursor: "pointer",
            fontSize:'25px',
            boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
            zIndex: 1000
          }}
        >
          <GoMoveToTop />
        </button>
      )}
    </>
  );
};

export default ScrollProgressBar;
