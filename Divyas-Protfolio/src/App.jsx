import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './App.css';
import NavbarComponent from './components/NavbarComponent';
import Carosoel from './components/Carosoel';
import Cards from './components/Cards';
import FooterContent from './components/FooterContent';
import FooterComponent from './components/FooterComponent';
import Home from './assets/pages/Home';
import About from './assets/pages/About';
import Services from './assets/pages/Services';
import Contact from './assets/pages/Contact';

function App() {
  return (
    <Router>
      <div className="app-container">
        <NavbarComponent />
        <main>
          <Routes>
            <Route path="/" element={
              <>
                <Carosoel/>
                <Cards />
              </>
            } />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <FooterContent />
        <FooterComponent />
      </div>
    </Router>
  )
}

export default App
