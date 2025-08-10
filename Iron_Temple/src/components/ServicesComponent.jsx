import React from 'react'
import ServiceImage from './../assets/images/services.jpg'
const ServicesComponent = () => {
    return (
        <div>
            <div className="row justify-content-evenly p-5">
                <h4 className='text-center pb-5'>Our Services</h4>
                <div className="col-md-3">
                    <div className="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">cardiac</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">legpress</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">muscle</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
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
                            <h5 className="card-title">weightgain</h5>
                            <p className="card-text">Some qck example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div class="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">diet</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">workout</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ServicesComponent