import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../../App.css';
import Carosoel from '../../components/Carosoel';
import Cards from '../../components/Cards';

function Home() {
  return (
    <div className="home-container">
      <Carosoel/>
      <Cards />
    </div>
  )
}

export default Home;
