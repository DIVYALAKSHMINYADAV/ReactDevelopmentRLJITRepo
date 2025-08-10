import React from 'react'
import CarouselComponent from "./../components/CarouselComponent"
import TeamMembersComponent from '../components/TeamMembersComponent'
import GrowthComponent from '../components/GrowthComponent'
const Home = () => {
  return (
    <div>
        <CarouselComponent/>
        <TeamMembersComponent />
        <GrowthComponent />
    </div>
  )
}

export default Home