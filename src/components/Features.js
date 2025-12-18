import { Container, Row, Col } from 'react-bootstrap';
import './Features.css';

const Features = () => {
  const features = [
    {
      icon: '📱',
      title: 'Web Application',
      description: 'Lorem Ipsum is simply',
      iconClass: 'feature-icon-web'
    },
    {
      icon: '💻',
      title: 'SEO Optimization',
      description: 'Lorem Ipsum is simply',
      iconClass: 'feature-icon-seo'
    },
    {
      icon: '🎮',
      title: 'AR/VR Solutions',
      description: 'Lorem Ipsum is simply',
      iconClass: 'feature-icon-ar'
    },
    {
      icon: '📱',
      title: 'Mobile Applications',
      description: 'Lorem Ipsum is simply',
      iconClass: 'feature-icon-mobile'
    }
  ];

  return (
    <section className="features-section">
      <Container>
        <Row className="justify-content-center">
          {features.map((feature, index) => (
            <Col
              key={index}
              xs={12} md={6} lg={3}
              className="mb-4"
            >
              <div className="feature-card">
                <div className={`feature-icon-container ${feature.iconClass}`}>
                  {feature.icon}
                </div>

                <div className="feature-content">
                  <h5 className="feature-title">
                    {feature.title}
                  </h5>
                  <p className="feature-description">
                    {feature.description}
                  </p>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Features;
