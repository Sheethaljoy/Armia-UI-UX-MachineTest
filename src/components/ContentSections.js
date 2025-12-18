import { Container, Row, Col } from "react-bootstrap";
import './ContentSections.css';

const ContentSections = () => {
  return (
    <div className="content-sections">
      <Container>
        <h2 className="content-main-heading">
         Lorem Ipsum is simply dummy text of the printing. 
        </h2>
        <p className="content-main-para">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's
        </p>
      </Container>

      <section className="content-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <div className="content-badge">
                <div className="badge-icon teal">
                  <img src="/assets/happy 1.svg" alt="Innovation icon" />
                </div>
                <div className="badge-content">
                  <div className="badge-title">Lorem Ipsum is simply dummy text</div>
                  <div className="badge-subtitle">Lorem Ipsum is simply dummy text</div>
                </div>
              </div>

              <h3 className="content-section-heading">
                <span className="highlight-text">Lorem Ipsum</span> is simply dummy text of the printing. 
              </h3>

              <p className="content-section-para">
                KODEX TECHNOLOGY (PVT) LTD is a team of experienced professionals
                delivering high-quality mobile applications with modern frameworks and best practices.
              </p>
            </Col>

            <Col lg={6}>
              <img src="/assets/img 2.svg" className="content-image" alt="Mobile development illustration" />
            </Col>
          </Row>
        </Container>
      </section>

      <section className="content-section">
        <Container>
          <Row className="align-items-center flex-lg-row-reverse">
            <Col lg={6}>
              <div className="content-badge">
                <div className="badge-icon blue">
                  <img src="/assets/happy 1.svg" alt="Quality icon" />
                </div>
                <div className="badge-content">
                 <div className="badge-title">Lorem Ipsum is simply dummy text</div>
                  <div className="badge-subtitle">Lorem Ipsum is simply dummy text</div>
                </div>
              </div>

              <h3 className="content-section-heading">
                <span className="highlight-text">Lorem Ipsum </span> is simply dummy text of the printing. 
              </h3>

               <p className="content-section-para">
                KODEX TECHNOLOGY (PVT) LTD is a team of experienced professionals
                delivering high-quality mobile applications with modern frameworks and best practices.
              </p>
            </Col>

            <Col lg={6}>
              <img src="/assets/img 3.svg" className="content-image" alt="Cross-platform development illustration" />
            </Col>
          </Row>
        </Container>
      </section>

      <section className="content-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <div className="content-badge">
                <div className="badge-icon purple">
                  <img src="/assets/happy 1.svg" alt="Technology icon" />
                </div>
                <div className="badge-content">
                   <div className="badge-title">Lorem Ipsum is simply dummy text</div>
                  <div className="badge-subtitle">Lorem Ipsum is simply dummy text</div>
                </div>
              </div>

              <h3 className="content-section-heading">
               <span className="highlight-text">Lorem Ipsum</span> is simply dummy text of the printing. 
              </h3>

              <p className="content-section-para">
                KODEX TECHNOLOGY (PVT) LTD is a team of experienced professionals
                delivering high-quality mobile applications with modern frameworks and best practices.
              </p>
            </Col>

            <Col lg={6}>
              <img src="/assets/img 4.svg" className="content-image" alt="AR/VR solutions illustration" />
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default ContentSections;
