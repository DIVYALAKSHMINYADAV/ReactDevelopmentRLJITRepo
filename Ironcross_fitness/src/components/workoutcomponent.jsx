import React from 'react'
import workoutImage from './../assets/images/workout.jpg'
const workoutcomponent = () => {
  return (
    <div>
        <div className="row justify-content-evenly p-5">
            <h4 className='text-center pb-5 py-2'>workout</h4>
            <div className="col-md-5">
                <img src={workoutImage} className="img-fluid" alt="..."></img>
            </div>
            <div className="col-md-5">
                <p style={{textAlign:'justify'}}> a practice or exercise to test or improve one's fitness for athletic competition, ability, or performance</p>
                <button type="button" className="btn btn-outline-danger">Explore Now</button>
            </div>
        </div>
    </div>
  )
}

export default workoutComponent