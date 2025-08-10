import React, { useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';

function NavbarComponent() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <Navbar 
      bg="primary" 
      data-bs-theme="dark"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        height: scrolled ? '50px' : '70px',
        transition: 'all 0.3s ease',
        backgroundColor: scrolled ? '#12044dff' : '#12044dff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly',
      }}
    >
        <Navbar.Brand href="#home" style={{width:'400px',marginLeft:'30px'}}>Ganeshappa Gym</Navbar.Brand>
      <Container>
        <Nav className="me-auto" style={{display: 'flex',justifyContent:'end',alignItems:"flex-end", width: '100%',marginRight: '20px'}}>
          <Nav.Link as={Link} to="/"><strong>Home</strong></Nav.Link>
          <Nav.Link as={Link} to="/services"><strong>Services</strong></Nav.Link>
          <Nav.Link as={Link} to="/about"><strong>About Us</strong></Nav.Link>
          <Nav.Link as={Link} to="/contact"><strong>Contact Us</strong></Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default NavbarComponent;
