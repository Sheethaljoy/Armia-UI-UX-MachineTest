import { Container, Row, Col } from 'react-bootstrap';
import './Partners.css';

const Partners = () => {
  const partners = [
    { name: 'Company 1', logo: '/assets/comp 1.svg' },
    { name: 'Company 2', logo: '/assets/comp 2.svg' },
    { name: 'Company 3', logo: '/assets/comp 3.svg' },
    { name: 'Company 4', logo: '/assets/comp 4i.svg' }
  ];

  return (
    <section className="partners-section">
      <Container>
        <Row>
          <Col className="text-center">
            <h4 className="partners-heading">
              Trusted by Industry Leaders
            </h4>
            <div className="partners-grid">
              {partners.map((partner, index) => (
                <div key={index} className="partner-item">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="partner-logo"
                  />
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Partners;