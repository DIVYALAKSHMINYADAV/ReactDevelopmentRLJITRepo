
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Container from 'react-bootstrap/Container';
import Img1 from '../assets/IMG-20250807-WA0002.jpg';
import Img2 from '../assets/IMG-20250807-WA0004.jpg';
import Img3 from '../assets/IMG-20250807-WA0005.jpg';
import Img4 from '../assets/IMG-20250807-WA0006.jpg';
import Img5 from '../assets/IMG-20250807-WA0007.jpg';
import Img6 from '../assets/IMG-20250807-WA0008.jpg';

function Cards() {
  const cardData = [
    {
      title: "Fitness",
      text: "Fitness is not about being better than someone else. It's about being better than you used to be.",
      image: Img1
    },
    {
      title: "Exercise",
      text: "Exercise is a celebration of what your body can do, not a punishment for what you ate.",
      image: Img2
    },
    {
      title: "diet",
      text: "diet is the foundation of fitness. You can't out-exercise a bad diet.",
      image: Img3
    },
    {
      title: "Equipments",
      text: "Equipment is essential for a successful workout. The right tools can make all the difference.",
      image: Img4
    },
    {
      title: "growth fitness",
      text: " Growth in fitness is a journey, not a destination. Every step forward is a step towards a healthier you.",
      image: Img5
    },
    {
      title: "competition in gym",
      text: "Competition in the gym is not about beating others, it's about pushing your own limits and achieving personal bests.",
      image: Img6
    }
  ];

  return (
    <Container className="py-5">
      <h2 className="text-center mb-5" style={{color:'white'}}>Our Services</h2>
      <Row xs={1} md={2} lg={3} className="g-4">
        {cardData.map((card, idx) => (
          <Col key={idx} className="d-flex justify-content-center">
            <Card 
              style={{ 
                width: '100%', 
                maxWidth: '350px', 
                height: '550px',
                transition: 'transform 0.3s ease',
                cursor: 'pointer'
              }}
              className="h-100 shadow-sm hover-shadow"
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <Card.Img 
                variant="top" 
                src={card.image}
                style={{ height: '250px', objectFit: 'cover' }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="mb-3">{card.title}</Card.Title>
                <Card.Text style={{ fontSize: '16px', flexGrow: 1, lineHeight: '1.6' }}>
                  {card.text}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Cards;
