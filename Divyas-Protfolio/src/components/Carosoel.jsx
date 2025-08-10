import Carousel from 'react-bootstrap/Carousel';
import Carosoel1 from '../assets/Carosoel1.png';
import Carosoel2 from '../assets/Carosoel2.png';
import Carosoel3 from '../assets/Carosoel3.png';

function Carsoel() {
  return (
    <Carousel style={{ height: '500px' ,marginTop: '20px' }}>
      <Carousel.Item style={{ height: '500px' }}>
        <img
          className="d-block w-100 h-100"
          src={Carosoel1}
          alt="First slide"
          style={{ objectFit: 'cover' }}
        />
        <Carousel.Caption>
          <h3>Welcome to My Gym</h3>
          <p>Discover to My New Gym.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item style={{ height: '400px' }}>
        <img
          className="d-block w-100 h-100"
          src={Carosoel2}
          alt="Second slide"
          style={{ objectFit: 'cover' }}
        />
        <Carousel.Caption>
          <h3>Creative Solutions</h3>
          <p>Innovative projects that solve real-world problems.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item style={{ height: '400px' }}>
        <img
          className="d-block w-100 h-100"
          src={Carosoel3}
          alt="Third slide"
          style={{ objectFit: 'cover' }}
        />
        <Carousel.Caption>
          <h3>Let's Connect</h3>
          <p>Ready to bring your ideas to life with modern web technologies.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Carsoel;
