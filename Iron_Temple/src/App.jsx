import footercomponents from "./components/footercomponents"
import NavBarComponents from "./components/NavBarComponents"
import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router'
import Home from "./pages/Home"
import Services from "./pages/Services"
import About from "./pages/About"
import Contact from "./pages/Contact"
import FooterContent from "./components/FooterContent"
function App() {
  
  return (
    <>
      <BrowserRouter>
          <NavBarComponents />
          <Routes>
              <Route path={'/'} element={<Home />} ></Route>
              <Route path={'/services'} element={<Services />} ></Route>
              <Route path={'/about'} element={<About />} ></Route>
              <Route path={'/contact'} element={<Contact />} ></Route>
          </Routes>
          <FooterContent />
          <footercomponents />
      </BrowserRouter>
    </>
  )
}

export default App
