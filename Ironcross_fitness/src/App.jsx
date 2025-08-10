import FooterComponent from "./components/FooterComponent"; // Ensure correct casing
import NavBarComponent from "./components/NavBarComponent"; // Ensure correct casing
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom'; // Use 'react-router-dom' instead of 'react-router'
import Home from "./pages/Home"; // Ensure this file exists
import Meals from "./pages/Meals"; // Ensure this file exists
import Workout from "./pages/Workout"; // Ensure this file exists
import Contact from "./pages/Contact"; // Ensure this file exists
import FooterContent from "./components/FooterContent";

function App() {
  return (
    <>
      <BrowserRouter>
        <NavBarComponent />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/meals" element={<Meals />} />
          <Route path="/workout" element={<Workout />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <FooterContent />
        <FooterComponent />
      </BrowserRouter>
    </>
  );
}

export default App;
