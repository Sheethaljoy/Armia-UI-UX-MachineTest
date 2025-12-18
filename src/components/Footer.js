import { Container, Row, Col } from 'react-bootstrap';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="custom-footer">
      <Container>
        <Row className="footer-content">
          <Col lg={4} md={6} className="mb-4">
            <h5 className="footer-logo">LOGO</h5>
            <p className="footer-para">
              Lorem ipsum is simply dummy text of the printing and typesetting industry.
            </p>
            <p className="footer-para">@Lorem</p>
          </Col>
          
          <Col lg={4} md={6} className="mb-4">
            <h6 className="footer-heading">About us</h6>
            <ul className="list-unstyled footer-links">
              <li><a href="#" className="footer-para">Lorem</a></li>
              <li><a href="#" className="footer-para">Portfolio</a></li>
              <li><a href="#" className="footer-para">Careers</a></li>
              <li><a href="#" className="footer-para">Contact us</a></li>
            </ul>
          </Col>
          
          <Col lg={4} md={6} className="mb-4">
            <h6 className="footer-heading">Contact us</h6>
            <p className="footer-para">
              Lorem ipsum is simply dummy text of the printing and typesetting industry.
            </p>
            <p className="footer-para">+908 89097 890</p>
          </Col>
        </Row>
        
        <Row className="social-row">
          <Col className="text-center">
            <div className="social-icons">
              <a href="#" className="social-icon">
                <img src="/assets/facebook 1.svg" alt="Facebook" className="social-icon-img" />
              </a>
              <a href="#" className="social-icon">
                <img src="/assets/instagram 1.svg" alt="Instagram" className="social-icon-img" />
              </a>
              <a href="#" className="social-icon">
                <img src="/assets/twitter 1.svg" alt="Twitter" className="social-icon-img" />
              </a>
              <a href="#" className="social-icon">
                <img src="/assets/linkedin 1.svg" alt="LinkedIn" className="social-icon-img" />
              </a>
            </div>
          </Col>
        </Row>
        
        <hr className="footer-divider" />
        
        <Row>
          <Col className="text-center">
            <p className="footer-copyright">
              Copyright © 2021 Lorem All rights Reserved
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;