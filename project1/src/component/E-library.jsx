import React from 'react';
import {FaTelegram } from 'react-icons/fa'
function Elibrary() {
  return (
    <div className="container">
      {/* Image Section */}
      <div className="imgContainer d-flex justify-content-center my-3" style={{ opacity: 1, transform: 'none' }}>
        <img
          src="	https://www.appliedforensicresearchsciences.in/static/media/elib.8f51d23ad9585e109170.jpg"
          alt="E_Library"
          className="src"
          style={{ width: '35%', boxShadow: 'rgba(0, 0, 0, 0.3) 0px 4px 6px' }}
        />
      </div>

      {/* Telegram Link */}
      <div className="d-flex justify-content-center fs-5">
        <a href="https://t.me/afsjstudent" className="text-info text-decoration-none">
        <FaTelegram />&nbsp; Telegram Group
        </a>
      </div>

      {/* Horizontal Line */}
      <div className="horLine d-flex justify-content-center">
        <hr style={{ width: '50%', height: '4px', color: 'red', backgroundColor: 'red' }} />
      </div>

      {/* Category Button and Sidebar */}
      <div className="libContainer my-3">
        {/* <button
          className="btn btn-secondary"
          data-bs-toggle="offcanvas"
          data-bs-target="#offcanvasExample"
          aria-controls="offcanvasExample"
          style={{ color: 'black', fontSize: 'large', fontFamily: 'cursive' }}
        >
          Categories &nbsp;<i className="bi bi-list"></i>
        </button> */}

        <div className="offcanvas offcanvas-start" tabIndex="-1" id="offcanvasExample" aria-labelledby="offcanvasExampleLabel">
          <div className="offcanvas-header">
            <h5
              className="offcanvas-title"
              style={{ color: 'red', fontWeight: 'bold', fontFamily: 'fantasy', fontSize: '22px' }}
            >
              Categories
            </h5>
            <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
          </div>
          <div className="offcanvas-body">
            {[
              ['FENT', 'Forensic entomology'],
              ['FPAT', 'Forensic pathology'],
              ['FODO', 'Forensic odontology'],
              ['FENG', 'Forensic engineering'],
              ['FANT', 'Forensic anthropology'],
            ].map(([key, label]) => (
              <div className="d-grid gap-2 mx-auto my-3" key={key}>
                <a
                  className="btn btn-outline-danger"
                  href={`/e/lib/category/catKey/${key}`}
                  style={{
                    color: 'black',
                    fontFamily: 'Pacifico',
                    fontWeight: 500,
                    letterSpacing: '0.1rem',
                  }}
                >
                  {label}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Book Cards */}
        <div className="books row row-cols-1 row-cols-md-3 g-4 my-3">
          {[
            {
              title: 'Forensic Anthropology',
              desc: 'This book provide you in detail concepts of forensic anthropology,it is a special sub-field of physical anthropology (the study of human remains) that involves applying skeletal analysis and techniques in archaeology to solving criminal cases.',
              img: 'https://i.postimg.cc/RFQBXqYH/book5.jpg',
              link: 'https://rlmc.edu.pk/themes/images/gallery/library/books/Forensic%20Medicine/Forensic_Anthropology_and_Medicine__Compleme.pdf',
            },
            {
              title: 'Forensic Engineering',
              desc: 'This book provide you in detail concepts of forensic engineering,it is the application of engineering principles to the investigation of failures or other performance problems.',
              img: 'https://i.postimg.cc/cHNWRfFW/book4.png',
              link: 'https://silo.tips/download/forensic-engineering-second-edition-3',
            },
            {
              title: 'Forensic Odontology',
              desc: 'This book provide you in detail concepts of forensic Odontology,it is proper handling, examination, and evaluation of dental evidence, which will be presented in the interest of justice.',
              img: 'https://i.postimg.cc/pVCvjhzN/book3.jpg',
              link: 'https://www.dentalage.co.uk/wp-content/uploads/2014/09/aafs_odontology_ebook2011-2012.pdf',
            },
            {
              title: 'Forensic Pathology',
              desc: 'This book provide you in detail concepts of forensic Pathology,it is pathology that focuses on determining the cause of death by examining a corpse.',
              img: 'https://i.postimg.cc/KjGyVxXs/book2.jpg',
              link: 'https://rlmc.edu.pk/themes/images/gallery/library/books/Forensic%20Medicine/Forensic_Pathology__Second_Edition.pdf',
            },
            {
              title: 'Forensic Entomology',
              desc: 'This book provide you in detail concepts of forensic entomology,it is the study of arthropods, especially insects, associated with crimes and other aspects of the courts and judicial system.',
              img: 'https://i.postimg.cc/Wz5PcCTp/book1.jpg',
              link: 'https://old.amu.ac.in/emp/studym/99995708.pdf',
            },
          ].map((book, index) => (
            <div className="col h-100" key={index}>
              <div className="card" style={{ boxShadow: 'rgb(38, 57, 77) 0px 20px 30px -10px' }}>
                <img
                  src={book.img}
                  className="card-img-top"
                  alt="book img"
                  style={{
                    boxShadow: 'rgba(0, 0, 0, 0.16) 0px 1px 4px, rgb(51, 51, 51) 0px 0px 0px 3px',
                  }}
                />
                <div className="card-body">
                  <h6 className="card-title fw-bold">{book.title}</h6>
                  <p className="card-text">{book.desc}</p>
                </div>
                <div className="card-footer">
                  <a href={book.link} className="btn btn-primary" style={{ width: '100%' }} target='_blank'>
                  <i className="bi bi-download"></i>
                  Download
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Elibrary;
