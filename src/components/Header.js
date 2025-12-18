import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import './Header.css';

const Header = () => {
  return (
    <Navbar bg="white" expand="lg" className="header-navbar">
      <Container>
        <Navbar.Brand href="#" className="header-logo">
          LOGO
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto header-nav">
            <Nav.Link href="#" className="header-nav-link active">Home</Nav.Link>
            <Nav.Link href="#" className="header-nav-link">About us</Nav.Link>
            <Nav.Link href="#" className="header-nav-link">Services</Nav.Link>
            <Nav.Link href="#" className="header-nav-link">Blog</Nav.Link>
          </Nav>
          <Button className="header-contact-btn">
            Contact us
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;