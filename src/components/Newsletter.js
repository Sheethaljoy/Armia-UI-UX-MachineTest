import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import './Newsletter.css';

const Newsletter = () => {
  return (
    <section className="newsletter-section">
      <Container>
        <Row className="justify-content-center">
          <Col lg={8} className="text-center">
            <h2 className="newsletter-heading">
              Lorem Ipsum is simply dummy text of the printing.
            </h2>
            <div className="newsletter-form-container">
              <Form className="newsletter-form">
                <div className="input-button-group">
                  <Form.Control
                    type="email"
                    placeholder="Enter your email"
                    className="newsletter-input"
                  />
                  <Button type="submit" className="newsletter-button">
                    SUBSCRIBE
                  </Button>
                </div>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Newsletter;