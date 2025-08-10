
import {BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from "./Components/NavBar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import './App.css';
import FooterComponent from './Components/FooterComponent';
function App() {

  return (
    <>
     
      <BrowserRouter>
       <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <FooterComponent />
      </BrowserRouter>
      
    </>
  )
}

export default App
