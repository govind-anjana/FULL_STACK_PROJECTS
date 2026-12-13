import React from 'react'

function Contact() {
  return (
    <div className='container'>
    <div className='contact text-center my-4'>
      <img src="https://www.appliedforensicresearchsciences.in/static/media/contactBanner.1e488093bac98ff30a2a.jpg "/>
    </div>
    <div className='row p-3 '>
      <div className='border border-2 col-md-6 card1 p-2 rounded-3'>
        <h5 className='text-center fw-bold'>Get in Touch</h5>
        <form>
          <label for="name">Enter Full Name:</label><br/>
          <input type='text' id="name" placeholder='Your Name'/><br/>
          <label for="email">Enter Email:</label><br/>
          <input type='text' id="email" placeholder='name@example.com'/><br/>
          <label for="message">Enter Message</label><br/>
          <textarea rows="5" placeholder='Your Message'></textarea><br/>
          <button className='btn btn-warning w-100'>Send Message</button>
        </form>
      </div>
      <div className='col-md-6 rounded-3' >
      <iframe title="Google Map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.4667910424887!2d75.85271794901817!3d22.710885119396995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3963029d8d31129b%3A0x8d9fee0077bf145a!2sAPPLIED%20FORENSICS%20RESEARCH%20SCIENCES!5e0!3m2!1sen!2sin!4v1729192839895!5m2!1sen!2sin" width="100%" height="300" loading="lazy" referrerpolicy="no-referrer-when-downgrade" style={{opacity: '1' , transform:' none',borderRadius:"20px"}} className='border border-2 '></iframe>
      </div>
    </div>
    </div>
  )
}

export default Contact