import React from 'react'
import Doumbles from '../Components/Doumbles'
import Fitness from '../Components/Fitness'
import RequestDemo from '../Components/RequestDemo'
import MachineWorkout from '../Components/MachineWorkout'

const Home = () => {
  return (
    <div>
        <h2 className='text-center'>HOME</h2>
         <Doumbles />
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus assumenda esse fugiat, explicabo rem culpa vel ea nobis velit cumque minima. Accusamus quia aut veniam velit commodi provident cumque ex.
        <Fitness />
        <RequestDemo />
        <MachineWorkout />
        </div>
  )
}

export default Home