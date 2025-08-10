import React from 'react'
import AboutImage from './../assets/IMG-20250807-WA0002.jpg'
const AboutComponent = () => {
  return (
    <div>
        <div className="row justify-content-evenly p-5">
            <h4 className='text-center pb-5 py-2' >About Us</h4>
            <div className="col-md-5">
                <img src={AboutImage} className="img-fluid" alt="..."></img>
            </div>
            <div className="col-md-5">
                <p style={{textAlign:'justify'}}>we believe that fitness is not just a goal but a lifestyle.Our gym is equipped with modern machines.</p>
                <button type="button" className="btn btn-outline-danger">Explore Now</button>
            </div>
        </div>
    </div>
  )
}

export default AboutComponent