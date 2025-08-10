import React from 'react'

const RequestDemo = () => {
    return (
        <div>
            <h3 className="text-center">RequestDemo</h3>
            <div className="border border-5 border-danger">
                <div className="row justify-content-evenly p-5 ">
                    <div className="col-md-3 m-2 text-center">
                        <div className="border border-5 border-black rounded-3 p-3 bg-primary-subtle" style={{ color: "black" }}>2500+
                            Gym's world wide <i class="bi bi-cash-coin"></i><br />
                            Total count : 3000+
                        </div>
                    </div>
                    <div className="col-md-3 m-2 text-center">
                        <div className="border border-5 border-black rounded-3 p-3 bg-primary-subtle">2500+
                            Gym's world wide <i class="bi bi-clipboard-heart-fill"></i><br />
                            Total count : 3000+
                        </div>
                    </div>
                </div>

                <div className="row justify-content-evenly p-5 ">

                    <div className="col-md-3 m-2 text-center">
                        <div className="border border-5 border-black rounded-3 p-3 bg-danger-subtle">2500+
                            Gym's world wide <i class="bi bi-code-square"></i><br />
                            Total count : 3000+
                        </div>
                    </div>
                    <div className="col-md-3 m-2 text-center">
                        <div className="border border-5 border-black rounded-3 p-3 bg-danger-subtle">2500+
                            Gym's world wide <i class="bi bi-cpu-fill"></i><br />
                            Total count : 3000+
                        </div>
                    </div>
                </div>

                <div className="row justify-content-evenly p-5">
                    <div className="col-md-3 m-2 text-center">
                        <div className="border border-5 border-black rounded-3 p-3 bg-info-subtle">2500+
                            Gym's world wide <i class="bi bi-database-fill-up"></i><br />
                            Total count : 3000+
                        </div>
                    </div>
                    <div className="col-md-3 m-2 text-center">
                        <div className="border border-5 border-black rounded-3 p-3 bg-info-subtle">2500+
                            Gym's world wide <i class="bi bi-device-hdd"></i><br />
                            Total count : 3000+
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RequestDemo