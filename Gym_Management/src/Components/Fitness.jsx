import React from 'react'
import EcquipmentsImage from './../assets/images/Ecquipments.jpg'
const Fitness = () => {
  return (
    <div>
        <div className="row justify-content-evenly p-5">
                    <h4 className='text-center pb-5 py-2'>Fitness</h4>
                    <div className="col-md-5">
                        <img src={EcquipmentsImage} className="d-block"  alt="EcquipmentsImage"></img>
                    </div>
                    <div className="col-md-5">
                        <p>Fitness equipment can be divided into two categories based on function and use:cardio equipment and strength equipment.
                        </p>
                    </div>
                </div>
        
    </div>
  )
}

export default Fitness