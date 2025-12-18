import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import './CTASection.css';

function CTASection() {
  return (
    <section className="cta-section">
      <Container>
        <div className="cta-wrapper">
          <Row className="g-0">
            {/* Left Card */}
            <Col lg={6}>
              <Card className="cta-card light-card">
                <Card.Body className="d-flex flex-column align-items-center text-center">
                  <h3 className="cta-heading">
                    Ready to Transform Your Business?
                  </h3>

                  <p className="cta-para text-muted">
                    KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & iOS.
                  </p>

                  <Button className="cta-btn cta-btn-primary">
                    View More
                  </Button>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={6}>
              <Card className="cta-card blue-card">
                <Card.Body className="d-flex flex-column align-items-center text-center">
                  <h3 className="cta-heading text-white">
                    Start Your Project Today
                  </h3>

                  <p className="cta-para text-white">
                  KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & iOS.
                  </p>

                  <Button className="cta-btn cta-btn-light">
                   View More
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default CTASection;
