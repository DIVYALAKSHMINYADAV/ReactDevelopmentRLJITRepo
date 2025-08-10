import React from 'react';
import { Link } from 'react-router-dom';

const FooterContent = () => {
  return (
    <div style={{ backgroundColor: '#12044dff', color: 'white', padding: '20px', textAlign: 'center' }}>
        <div className="row bg-success justify-content-evenly p-5" style={{backgroundColor: '#3411c0ff'}}>
            <div className="col-md-3 text-white">
                <h6>Divya Portfolio CR</h6>
                <p>upcoming topper of data science Rljit doddaballapur</p>
            </div>
            <div className="col-md-3 text-white ">
                <h6>Important Links</h6>
                <Link to={'/'} className='text-decoration-none text-white' style={{display:'block'}}>Home</Link>
                <Link to={'/services'} className='text-decoration-none text-white' style={{display:'block'}}>Services</Link>
                <Link to={'/about'} className='text-decoration-none text-white' style={{display:'block'}}>About</Link>
                <Link to={'/contact'} className='text-decoration-none text-white' style={{display:'block'}}>Contact</Link>
            </div>
            <div className="col-md-3 text-white">
                <h6>Address</h6>
                <p> Nelkunte</p>
                <i className="bi bi-telephone-inbound"></i>
                <span>: 080-234-567-123</span>
            </div>
        </div>
    </div>
  )
}

export default FooterContent