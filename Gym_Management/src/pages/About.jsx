import React from 'react'
import Doumbles from '../Components/Doumbles'
import AboutImage from './../assets/images/about.png'
const About = () => {
    return (
        <div>
            <div className="row justify-content-evenly p-5">
                <h4 className='text-center pb-5 py-2'>About Us</h4>
                <div className="col-md-5">
                    <p>Gym management encompasses the processes and strategies involved in efficiently running a fitness center, from membership management to staff oversight and financial tracking. Effective gym management is crucial for member satisfaction, operational efficiency, and ultimately, business success. </p>
                    <p>Membership Management:
                        This includes everything from member sign-ups, billing, and renewals to tracking attendance and managing access. </p>
                    <p>Class Scheduling and Bookings:
                        Efficiently managing class schedules, booking slots, and trainer assignments is vital for member engagement. </p>
                    <p>Staff Management:
                        This involves managing staff schedules, tracking attendance, and handling payroll.</p>
                    <p>Financial Management:
                        This includes managing payments, generating reports, and forecasting finances. </p>
                    <p>Equipment Management:
                        Ensuring that equipment is well-maintained and in working order is essential for a positive member experience. </p>
                </div>
                <div className="col-md-5">
                    <img src={AboutImage} alt="about" width={450} height={400} />
                </div>

            </div>

        </div>
    )
}

export default About