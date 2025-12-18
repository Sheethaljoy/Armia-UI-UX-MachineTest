import { Container, Row, Col, Button } from 'react-bootstrap';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="mb-4 mb-lg-0">
            <h1 className="hero-heading">
              Experienced <span className="text-primary">mobile and web</span> applications and website builders measuring
            </h1>
            <p className="hero-paragraph">
              KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & IOS.
            </p>
            <div className="hero-buttons">
              <Button className="hero-btn hero-btn-primary">
                Contact Us
              </Button>
              <Button className="hero-btn hero-btn-outline">
                View more
              </Button>
            </div>
          </Col>

          <Col lg={6} className="text-center position-relative">
            <div className="hero-image-container">
              <div className="hero-decoration hero-circle-1"></div>
              <div className="hero-decoration hero-circle-2"></div>
              <img
                src="/assets/Header img.svg"
                alt="Hero illustration"
                className="hero-img"
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Hero;
