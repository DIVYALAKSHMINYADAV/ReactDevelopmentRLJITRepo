import React from 'react'
import { Link } from 'react-router'

const FooterContent = () => {
  return (
    <div>
        <div className="row bg-success justify-content-evenly p-5">
            <div className="col-md-3 text-white">
                <h6>Ironcross_fitness</h6>
                <p>An iron cross</p>
            </div>
            <div className="col-md-3 text-white ">
                <h6>Important Links</h6>
                <Link to={'/'} className='text-decoration-none text-white' style={{display:'block'}}>Home</Link>
                <Link to={'/workouts'} className='text-decoration-none text-white' style={{display:'block'}}>workouts</Link>
                <Link to={'/Meals'} className='text-decoration-none text-white' style={{display:'block'}}>Meals</Link>
                <Link to={'/contact'} className='text-decoration-none text-white' style={{display:'block'}}>contact</Link>
            </div>
            <div className="col-md-3 text-white">
                <h6>Address</h6>
                <p>Ironcrossfitness Attigupe Metro Station Vijayanagar 2nd Pahse Bangalore - 560023</p>
                <i className="bi bi-telephone-inbound"></i>
                <span>: 080-234-567-123</span>
            </div>
        </div>
    </div>
  )
}

export default footercontent