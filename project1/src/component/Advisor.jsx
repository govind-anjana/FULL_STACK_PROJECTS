import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function Advisor() {
  // Array of advisor objects
  const advisors = [
    { fullName: "Dr. Mukul Sharma" },
    { fullName: "Dr. Navjot Kaur Kanwal" },
    { fullName: "Mr. Gaurav Ashok Varade" },
    { fullName: "Dr. VS Vermani" },
    { fullName: "Mr. R Chandra" },
    { fullName: "DR. S. VEERAMANI" },
    { fullName: "Mr. Gaurav A.Varade" },
    { fullName: "CS Pooja Shukla" },
    { fullName: "Dr. Rakesh Gupta" },
    { fullName: "Mr. Aditya Kumar" },
    { fullName: "Mr. Shobhit Verma" },
    { fullName: "Mrs. Vinny Sharma" },
    { fullName: "Dr. Swati D Mishra" },
    { fullName: "Dr. Umema Moshin" },
    { fullName: "Mrs. Renu Puranik" },
    { fullName: "Dr. Ashutosh Tripathi" },
    { fullName: "Mr. A.C. Puri" },
    { fullName: "Dr. Dinesh Sharma" }
  ];

  return (
    <div className="container">
      <br />
      <div className="px-md-5 p-2" style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
        <img src="	https://www.appliedforensicresearchsciences.in/static/media/advisoryBanner.1b251962c9213ed50613.jpg" alt="our cool volunteers" style={{width:'100%'}} />
      </div>

      <table
        className="table table-success table-striped table-hover"
        style={{
          boxShadow: 'rgba(6, 24, 44, 0.4) 0px 0px 0px 2px, rgba(6, 24, 44, 0.65) 0px 4px 6px -1px, rgba(255, 255, 255, 0.08) 0px 1px 0px inset',
          borderRadius: '10px',
          overflow: 'hidden',
          width: '100%',
          marginBottom: '20px',
          opacity: '1',
          willChange: 'opacity, transform',
          transform: 'none',
        }}
      >
        <thead>
          <tr>
            <th scope="col" style={{ color: 'rgb(255, 255, 255)', backgroundColor: 'rgb(31, 31, 31)' }}>
              Full Name
            </th>
          </tr>
        </thead>
        <tbody>
          {/* Mapping over the advisors array to display each advisor's full name */}
          {advisors.map((advisor, index) => (
            <tr key={index}>
              <td style={{ color: 'rgb(240, 240, 240)', backgroundColor: 'rgb(44, 44, 44)' }}>
                {advisor.fullName}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div
        className="px-md-5 p-2"
        style={{ display: 'flex', justifyContent: 'space-around' }}
      >
        <img
          src="https://www.appliedforensicresearchsciences.in/static/media/thankAdv.f21b8db2281bb42388ae.png"
          alt="Thank you our cool volunteers"
          style={{ width:'100%',
            boxShadow: 'rgba(50, 50, 93, 0.25) 0px 30px 60px -12px inset, rgba(0, 0, 0, 0.3) 0px 18px 36px -18px inset',
          }}
        />
      </div>
    </div>
  );
}

export default Advisor;
