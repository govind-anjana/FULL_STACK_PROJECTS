import React, { useState, useEffect } from 'react';
import './Mains.css'; // custom responsive styles
import {FaChevronRight,FaChevronLeft  } from 'react-icons/fa'
function Mains() {
  const arr = [
    "https://www.appliedforensicresearchsciences.in/static/media/carousel-1.563f5f35a23363e8d42a.png",
    "https://www.appliedforensicresearchsciences.in/static/media/carousel-2.fa9fcda7c10921b07d89.png",
    "https://www.appliedforensicresearchsciences.in/static/media/carousel-3.a2cff5c4aeaa7a070b0c.png",
    "https://www.appliedforensicresearchsciences.in/static/media/carousel-4.d4ecd0e0e9345a6f5b44.png",
    "https://www.appliedforensicresearchsciences.in/static/media/carousel-5.a3f43339eb8c067aa91b.png","https://www.appliedforensicresearchsciences.in/static/media/carousel-6.c4b4b2c8704d7cb4ce25.png","https://www.appliedforensicresearchsciences.in/static/media/carousel-7.a497745f9a5436caebf1.png","https://www.appliedforensicresearchsciences.in/static/media/first.1c17c1c31f83e6574125.webp"
  ];

  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => (prev + 1) % arr.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleNextImage = () => {
    setCount(prev => (prev + 1) % arr.length);
  };

  const handlePrevImage = () => {
    setCount(prev => (prev - 1 + arr.length) % arr.length);
  };

  return (
    <div className='carousel-container text-center position-relative'>
      <img src={arr[count]} className='w-100' alt="carousel" />

      <button className="btn btn-dark carousel-btn prev-btn" onClick={handlePrevImage}>
       <FaChevronLeft />
      </button>

      <button className="btn btn-dark carousel-btn next-btn" onClick={handleNextImage}>
      <FaChevronRight />
      </button>
    </div>
  );
}

export default Mains;
