import React from 'react'

const VisionMissionAimComponent = () => {
  return (
    <div>
        <div className="row justify-content-evenly ">
            <div className="col-md-3 text-center p-4">
                <h1><i className="bi bi-file-code-fill text-primary"></i></h1>
                <h4>Our Vision</h4>
                <p>The vision statement should be based upon your gym’s long-term goals and aspirations. This will serve as a roadmap, articulating what you want the gym to become or achieve in its future.</p>
            </div>
            <div className="col-md-3 text-center p-4">
                <h1><i className="bi bi-bookmarks-fill text-danger"></i></h1>
                <h4>Our Mission</h4>
                <p>Our mission is to reinvigorate lives through the provision of invigorating workouts, leading-edge fitness technologies, and a spirit of endless enthusiasm</p>
            </div>
            <div className="col-md-3 text-center p-4">
                <h1><i className="bi bi-calendar-range-fill text-success"></i></h1>
                <h4>Our Aims</h4>
                <p>Our goal is to infuse a sense of purpose into every workout, empowering members to reach their fitness goals with motivating, results-driven programming</p>
            </div>
        </div>
    </div>
  )
}

export default VisionMissionAimComponent