import React from 'react'
import ServiceImage from './../assets/IMG-20250807-WA0002.jpg'
const ServicesComponent = () => {
    return (
        <div>
            <div className="row justify-content-evenly p-5">
                <h4 className='text-center pb-5'>Our Services</h4>
                <div className="col-md-3">
                    <div className="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">Personal training</h5>
                            <p className="card-text">certified trainer offering customized fitness.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">group fitness class</h5>
                            <p className="card-text">zumba,yoga,pilates</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">strength and cardio equipment</h5>
                            <p className="card-text">state of the art machines</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row justify-content-evenly p-5">
                <div className="col-md-3">
                    <div className="card">
                        <img src={ServiceImage} className="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">diet</h5>
                            <p className="card-text">expert advice to fuel your fitness</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div class="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">body composition analysis</h5>
                            <p className="card-text">track fat,muscle,and progress</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">steam</h5>
                            <p className="card-text">relax and refresh</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ServicesComponent