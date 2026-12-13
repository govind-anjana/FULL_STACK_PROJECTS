import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

const Research = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndexes, setOpenIndexes] = useState([]); // Track open accordions

  // Toggle function for each item
  const toggleAccordion = (index) => {
    if (openIndexes.includes(index)) {
      setOpenIndexes(openIndexes.filter(i => i !== index));
    } else {
      setOpenIndexes([...openIndexes, index]);
    }
  };

  // Filtered list based on search query
  const filteredAccordionData = accordionData.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container">
      {/* Header */}
      <div className="header_image d-flex justify-content-center my-4">
        <img
          src="https://www.appliedforensicresearchsciences.in/static/media/rd.8a9bcd0e0d0315b2d39d.png"
          alt="Research Papers"
          style={{
            background: 'white',
            boxShadow: 'rgba(50, 50, 93, 0.25) 0px 30px 60px -12px inset, rgba(0, 0, 0, 0.3) 0px 18px 36px -18px inset',
            overflow: 'hidden',
            maxHeight: '170px',
          }}
        />
      </div>

      {/* Search */}
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search for a research paper..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Accordion List */}
      <div className="accordion">
        {filteredAccordionData.length > 0 ? (
          filteredAccordionData.map((item, index) => (
            <div className="accordion-item" key={index}>
              <h2 className="accordion-header">
                <button
                  className={`accordion-button fs-md-4 ${!openIndexes.includes(index) ? 'collapsed' : ''}`}
                  onClick={() => toggleAccordion(index)}
                  type="button"
                >
                  {item.title}
                </button>
              </h2>
              <div
                className={`accordion-collapse collapse ${openIndexes.includes(index) ? 'show' : ''}`}
              >
                <div className="accordion-body d-md-flex justify-content-between">
                  <a href={item.authorityLink} className="btn btn-outline-info btn-lg fw-bold my-md-1 my-2" target="_blank" rel="noopener noreferrer">
                    Publication Authority
                  </a>
                  <a href={item.downloadLink} className="btn btn-outline-success btn-lg fw-bold my-md-1 my-2" target="_blank" rel="noopener noreferrer">
                    Read or Download
                  </a>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No results found. Try another search term.</p>
        )}
      </div>
    </div>
  );
};

// Your accordionData (same as before)
const accordionData = [
    {
      title: "Medico-Legal Update",
      authorityLink: "https://ijop.net/index.php/mlu",
      downloadLink: "https://ijop.net/index.php/mlu/issue/view/63",
    },
    {
      title: "Unconventional powder method is a useful technique to determine the latent fingerprint impressions.",
      authorityLink: "https://www.heighpubs.org/jfsr/jfsr-aid1035.php",
      downloadLink: "https://www.hspioa.org/articles/jfsr-aid1035.pdf",
    },
    {
      title: "The scientific study of forensic entomology to identify crime scene insect species from Indore region",
      authorityLink: "https://medcraveonline.com/FRCIJ/FRCIJ-10-00352.pdf",
      downloadLink: "https://medcraveonline.com/FRCIJ/FRCIJ-10-00352.pdf",
    },
    {
      title: "Forensic Aspects of Voice Analysis in India",
      authorityLink: "https://www.academia.edu/79666600/Forensic_Aspects_of_Voice_Analysis_in_India",
      downloadLink: "https://www.academia.edu/79666600/Forensic_Aspects_of_Voice_Analysis_in_India",
    },
    {
      title: "Indian Journal of Forensic Medicine & Toxicology",
      authorityLink: "https://www.ijfmt.com/scripts/IJFMT_April-June%202020__DOI.pdf",
      downloadLink: "https://www.ijfmt.com/scripts/IJFMT_April-June%202020__DOI.pdf",
    },
    {
      title: "Detection of Footprint Impressions at the Scene of Crime-A Review",
      authorityLink: "https://juniperpublishers.com/jfsci/",
      downloadLink: "https://juniperpublishers.com/jfsci/pdf/JFSCI.MS.ID.555919.pdf",
    },
    {
      title: "Use Scientific Method to Detection and Comparison of Menstrual Blood Samples Found at the Crime Scene",
      authorityLink: "https://biomedres.us/abstracts/BJSTR.MS.ID.006599.php",
      downloadLink: "https://biomedres.us/pdfs/BJSTR.MS.ID.006599.pdf",
    },
    {
      title: "Development of Invisible Fingerprint Impressions using Medicine Powder",
      authorityLink: "https://www.academia.edu/50854717/DEVELOPMENT_OF_INVISIBLE_FINGERPRINT_IMPRESSIONS_USING_MEDICINE_POWDER",
      downloadLink: "https://www.iajps.com/wp-content/uploads/2021/08/17.IAJPS17082021.pdf",
    },
    {
      title: "Role of Trace Evidence in the solution of a mysterious crime",
      authorityLink: "http://www.ijaresm.com/uploaded_files/document_file/Rakesh_Mia,_Vijay_Panchal,_Yukta_Guglot,_Kirti_Chugh,_Riya_SinghQO7r.pdf",
      downloadLink: "http://www.ijaresm.com/products/download_document/document_file/Rakesh_Mia,_Vijay_Panchal,_Yukta_Guglot,_Kirti_Chugh,_Riya_SinghQO7r.pdf",
    },
    {
      title: "Psychological effects of COVID-19 on human’s life",
      authorityLink: "https://www.recentscientific.com/perspective-psychological-effects-covid-19-human%E2%80%99s-life-during-pandemic", 
      downloadLink: "https://www.recentscientific.com/sites/default/files/17760-A-2021.pdf", 
    },
    {
        title:'Indented Writing on Paper Developed by Side Light Method',
        authorityLink:'https://www.ijartet.com/v8i6',
        downloadLink:'https://ijartet.com/4076/v8i6/journal'
    },
    {
        title:'The Role of “Digital Forensic Photography”- In the Indian Criminal Justice System',
        authorityLink:'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3845243',
        downloadLink:'https://www.jetir.org/papers/JETIR2105285.pdf'
    },
    {
        title:'FORENSIC EXPERT ROLE: “CURRENT SCENARIO” IN INDIA',
        authorityLink:'https://journalcra.com/article/forensic-expert-role-%E2%80%9Ccurrent-scenario%E2%80%9D-india',
        downloadLink:'https://journalcra.com/sites/default/files/issue-pdf/40939_0.pdf'
    },
    {
        title:'Using Salt & Sugar Powder to Development Hidden Fingerprint Impressions at the Crime Scene',
        authorityLink:'https://medwinpublishers.com/IJFSC/',
        downloadLink:'https://medwinpublishers.com/IJFSC/using-salt-&-sugar-powder-to-development-hidden-fingerprint-impressions-at-the-crime-scene.pdf'
    },
    {
        title:'Determination of Age by Skull Suture',
        authorityLink:'https://legaldesire.com/determination-of-age-by-skull-suture/',
        downloadLink:'https://legaldesire.com/determination-of-age-by-skull-suture/'
    },
    {
        title:'Use of Hypnosis in Criminal Activity',
        authorityLink:'https://legaldesire.com/use-of-hypnosis-in-criminal-activity/',
        downloadLink:'https://legaldesire.com/?s=Use+of+Hypnosis+in+Criminal+Activity'
    }
  ];
  

export default Research;
