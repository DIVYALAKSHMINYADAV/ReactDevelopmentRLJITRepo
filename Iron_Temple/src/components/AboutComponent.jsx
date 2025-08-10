import React from 'react'
import AboutImage from './../assets/images/meals.jpg'
const AboutComponent = () => {
  return (
    <div>
        <div className="row justify-content-evenly p-5">
            <h4 className='text-center pb-5 py-2'>About Us</h4>
            <div className="col-md-5">
                <img src={AboutImage} className="img-fluid" alt="..."></img>
            </div>
            <div className="col-md-5">
                <p style={{textAlign:'justify'}}>Physical fitness is a state of health and well-being and, more specifically, the ability to perform aspects of sports, occupations, and daily activities. Physical fitness is generally achieved through proper nutrition</p>
                <button type="button" className="btn btn-outline-danger">Explore Now</button>
            </div>
        </div>
    </div>
  )
}

export default AboutComponent