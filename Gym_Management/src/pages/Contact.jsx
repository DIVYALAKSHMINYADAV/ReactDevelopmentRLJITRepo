import React from 'react'
import EcquipmentsImage from './../assets/images/Ecquipments.jpg'
const Contact = () => {
  return (
     <div>
            <div className="row justify-content-evenly p-5">
                        <h4 className='text-center pb-5 py-2'>Fitness</h4>
                        <div className="col-md-5">
                            <img src={EcquipmentsImage} className="d-block"  alt="EcquipmentsImage"></img>
                        </div>
                        <div className="col-md-5">
                             <p>Name: Divya </p>
        <p>Email: divya123@gmail.com</p>
        <p>Phone: 9876543210</p>

        
                        </div>
                    </div>
        </div>
  )
}

export default Contact