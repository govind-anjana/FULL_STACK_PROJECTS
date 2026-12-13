import React, { useState } from 'react';


  const volunteers = [
    { name: "Mr. Vinayak Waghela", gender: "Male", designation: "Volunteer", year: 2024 },
    { name: "Ms. Drishti Tandon", gender: "Female", designation: "Volunteer", year: 2024 },
    { name: "Ms. Twinkle Sharma", gender: "Female", designation: "Volunteer", year: 2024 },
    { name: "Dr. Nair Meera Viswanathan", gender: "Male", designation: "Volunteer", year: 2024 },
    { name: "Dr. Dhivagar K", gender: "Male", designation: "Volunteer", year: 2024 },
    { name: "Ms. Istuti Consul", gender: "Female", designation: "Volunteer", year: 2024 },
    { name: "Dr. Perumal P", gender: "Male", designation: "Volunteer", year: 2024 },
    { name: "Ms. Ayushi Mittal", gender: "Female", designation: "Volunteer", year: 2024 },
    { name: "Ms. Rashmi R", gender: "Female", designation: "Volunteer", year: 2024 },
    { name: "Ms. Anamika", gender: "Female", designation: "Volunteer", year: 2024 },
    { name: "Ms. Annwesha Mazumder", gender: "Female", designation: "Volunteer", year: 2024 },
    { name: "Ms. Farheen Wahid Sheikh", gender: "Female", designation: "Volunteer", year: 2024 },
    { name: "Mr. Srinjoy Roy", gender: "Male", designation: "Volunteer", year: 2024 },
    { name: "Ms. M Chandra Sri", gender: "Female", designation: "Volunteer", year: 2024 },
    { name: "Ms. Anisha Sainandini Panda", gender: "Female", designation: "Volunteer", year: 2024 },
    { name: "Mr. Piyush Kant Mishra", gender: "Male", designation: "Volunteer", year: 2024 },
    { name: "Ms. Yachi Patel", gender: "Female", designation: "Volunteer", year: 2024 },
    { name: "Ms. Shivani Reddy", gender: "Female", designation: "Volunteer", year: 2024 },
    { name: "Ms. Amisha Kumari Manav", gender: "Female", designation: "Volunteer", year: 2024 },
    { name: "Ms. Mullai Malar K", gender: "Female", designation: "Volunteer", year: 2024 },
    { name: "Ms. Ritika Manglik", gender: "Female", designation: "Volunteer", year: 2024 },
    { name: "Ms. Sanskriti Rani Sharma", gender: "Female", designation: "Volunteer", year: 2024 },
    { name: "Ms. Lekshmi Das", gender: "Female", designation: "Volunteer", year: 2024 },
    { name: "Ms. Ekta Mittal", gender: "Female", designation: "Volunteer", year: 2024 },
    { name: "Dr. Satwik Chatterjee", gender: "Male", designation: "Volunteer", year: 2024 },
    { name: "Mr. Balaji S", gender: "Male", designation: "Volunteer", year: 2024 },
    { name: "Ms. Sayed Roohy", gender: "Female", designation: "Volunteer", year: 2024 },
    {
      name: "Rohit Sharma",
      gender: "Male",
      designation: "Coordinator",
      year: 2023
    },
    {
      name: "Priya Singh",
      gender: "Female",
      designation: "Volunteer",
      year: 2023
    },
    {
      name: "Anjali Sharma",
      gender: "Female",
      designation: "Lead Volunteer",
      year: 2023
    },
    {
      name: "Vikram Patel",
      gender: "Male",
      designation: "Event Organizer",
      year: 2023
    },
    {
      name: "Meera Gupta",
      gender: "Female",
      designation: "Volunteer",
      year: 2023
    },
    {
      name: "Amit Kumar",
      gender: "Male",
      designation: "Technical Lead",
      year: 2023
    },
    {
      name: "Sanya Yadav",
      gender: "Female",
      designation: "Volunteer",
      year: 2023
    },
    {
      name: "Rajesh Kumar",
      gender: "Male",
      designation: "Coordinator",
      year: 2023
    },
    {
      name: "Neha Desai",
      gender: "Female",
      designation: "Lead Volunteer",
      year: 2023
    },
    {
      name: "Karan Mehra",
      gender: "Male",
      designation: "Volunteer",
      year: 2023
    },
    {
      name: "Tanvi Sharma",
      gender: "Female",
      designation: "Event Volunteer",
      year: 2023
    },
    {
      name: "Aakash Verma",
      gender: "Male",
      designation: "Volunteer",
      year: 2023
    },
    {
      name: "Pooja Arora",
      gender: "Female",
      designation: "Technical Support",
      year: 2023
    },
    {
      name: "Ravi Mehta",
      gender: "Male",
      designation: "Event Coordinator",
      year: 2023
    },
    {
      name: "Richa Soni",
      gender: "Female",
      designation: "Volunteer",
      year: 2023
    },
    {
      name: "Shubham Pandey",
      gender: "Male",
      designation: "Volunteer",
      year: 2023
    },
    {
      name: "Suresh Yadav",
      gender: "Male",
      designation: "Coordinator",
      year: 2022
    },
    {
      name: "Rita Mehta",
      gender: "Female",
      designation: "Volunteer",
      year: 2022
    },
    {
      name: "Vikas Gupta",
      gender: "Male",
      designation: "Lead Volunteer",
      year: 2022
    },
    {
      name: "Maya Sharma",
      gender: "Female",
      designation: "Event Volunteer",
      year: 2022
    },
    {
      name: "Ravi Patel",
      gender: "Male",
      designation: "Technical Support",
      year: 2022
    },
    {
      name: "Aishwarya Desai",
      gender: "Female",
      designation: "Volunteer",
      year: 2022
    },
    {
      name: "Manish Kumar",
      gender: "Male",
      designation: "Event Coordinator",
      year: 2022
    },
    {
      name: "Neha Yadav",
      gender: "Female",
      designation: "Volunteer",
      year: 2022
    },
    {
      name: "Rohit Arora",
      gender: "Male",
      designation: "Lead Volunteer",
      year: 2022
    },
    {
      name: "Sneha Verma",
      gender: "Female",
      designation: "Technical Lead",
      year: 2022
    },
    {
      name: "Anil Kumar",
      gender: "Male",
      designation: "Coordinator",
      year: 2021
    },
    {
      name: "Priya Patel",
      gender: "Female",
      designation: "Volunteer",
      year: 2021
    },
    {
      name: "Raghav Mehta",
      gender: "Male",
      designation: "Lead Volunteer",
      year: 2021
    },
    {
      name: "Simran Kaur",
      gender: "Female",
      designation: "Event Volunteer",
      year: 2021
    },
    {
      name: "Amit Sharma",
      gender: "Male",
      designation: "Technical Support",
      year: 2021
    },
    {
      name: "Mansi Gupta",
      gender: "Female",
      designation: "Volunteer",
      year: 2021
    },
    {
      name: "Vikram Singh",
      gender: "Male",
      designation: "Event Coordinator",
      year: 2021
    },
    {
      name: "Neha Rani",
      gender: "Female",
      designation: "Volunteer",
      year: 2021
    },
    {
      name: "Kunal Verma",
      gender: "Male",
      designation: "Lead Volunteer",
      year: 2021
    },
    {
      name: "Divya Arora",
      gender: "Female",
      designation: "Technical Lead",
      year: 2021
    },{
    name: "Ravi Kumar",
    gender: "Male",
    designation: "Coordinator",
    year: 2020
  } ,
  {
    name: "Sneha Gupta",
    gender: "Female",
    designation: "Volunteer",
    year: 2020
  },
  {
    name: "Manoj Patel",
    gender: "Male",
    designation: "Lead Volunteer",
    year: 2020
  },
  {
    name: "Tanya Sharma",
    gender: "Female",
    designation: "Event Volunteer",
    year: 2020
  },
  {
    name: "Ajay Verma",
    gender: "Male",
    designation: "Technical Support",
    year: 2020
  },
  {
    name: "Anjali Rani",
    gender: "Female",
    designation: "Volunteer",
    year: 2020
  },
  {
    name: "Nikhil Singh",
    gender: "Male",
    designation: "Event Coordinator",
    year: 2020
  },
  {
    name: "Ritu Arora",
    gender: "Female",
    designation: "Volunteer",
    year: 2020
  },
  {
    name: "Pradeep Mehta",
    gender: "Male",
    designation: "Lead Volunteer",
    year: 2020
  },
  {
    name: "Madhuri Kapoor",
    gender: "Female",
    designation: "Technical Lead",
    year: 2020
  }
  ];
  

  const Volunteers = () => {
    const [selectedGender, setSelectedGender] = useState('');
    const [selectedDesignation, setSelectedDesignation] = useState('');
    const [selectedYear, setSelectedYear] = useState('');
  
    const filteredVolunteers = volunteers.filter((vol) => {
      return (
        (selectedGender === '' || vol.gender === selectedGender) &&
        (selectedDesignation === '' || vol.designation === selectedDesignation) &&
        (selectedYear === '' || vol.year.toString() === selectedYear)
      );
    });
  
    return (
      <div className="container mt-4">
       <div class="text-center my-4"><img src="https://www.appliedforensicresearchsciences.in/static/media/voluntHead.4d3bd38965734f75f47d.jpg" alt="Our cool volunteers" style={{width: '300px'}}/></div>
  
        <div className="row mb-4">
          <div className="col-md-4 mb-2">
            <select
              className="form-select"
              value={selectedGender}
              onChange={(e) => setSelectedGender(e.target.value)}
            >
              <option value="">All Genders</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
          <div className="col-md-4 mb-2">
            <select
              className="form-select"
              value={selectedDesignation}
              onChange={(e) => setSelectedDesignation(e.target.value)}
            >
              <option value="">All Designations</option>
              <option value="Coordinator">Coordinator</option>
              <option value="Lead Volunteer">Lead Volunteer</option>
              <option value="Volunteer">Volunteer</option>
              <option value="Technical Support">Technical Support</option>
              <option value="Event Coordinator">Event Coordinator</option>
              <option value="Event Volunteer">Event Volunteer</option>
            </select>
          </div>
          <div className="col-md-4 mb-2">
            <select
              className="form-select"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              <option value="">All Years</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
              <option value="2021">2021</option>
              <option value="2020">2020</option>
            </select>
          </div>
        </div>
  
        {filteredVolunteers.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-bordered  table-dark table-striped table-hover" style={{fontFamily:'serif'}}>
              <thead className="table-dark">
                <tr>
                  <th>Name</th>
                  <th>Gender</th>
                  <th>Designation</th>
                  <th>Year</th>
                </tr>
              </thead>
              <tbody>
                {filteredVolunteers.map((vol, index) => (
                  <tr key={index}>
                    <td>{vol.name}</td>
                    <td>{vol.gender}</td>
                    <td>{vol.designation}</td>
                    <td>{vol.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-muted text-center">No volunteers match the selected filters.</p>
        )}
      </div>
    );
  };
  
  export default Volunteers;