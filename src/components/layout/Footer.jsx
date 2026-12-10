
import { Container, Row, Col, Nav } from "react-bootstrap";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light py-4 mt-auto border-top border-secondary">
      <Container>
        <Row className="gy-3 align-items-center">
          <Col md={4} className="text-center text-md-start">
            <h5 className="fw-bold mb-1">Santa Pilcha</h5>
            <p className="text-secondary small mb-0">
              Indumentaria y estilo para todos los días.
            </p>
          </Col>

          <Col md={4} className="text-center">
            <Nav className="justify-content-center gap-3">
              <Nav.Link as={Link} to="/" className="text-light p-0 small">
                Inicio
              </Nav.Link>
              <Nav.Link as={Link} to="/products" className="text-light p-0 small">
                Catálogo
              </Nav.Link>
              <Nav.Link as={Link} to="/cart" className="text-light p-0 small">
                Carrito
              </Nav.Link>
            </Nav>
          </Col>

          <Col md={4} className="text-center text-md-end">
            <span className="text-secondary small">
              © {currentYear} Santa Pilcha. Todos los derechos reservados.
            </span>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
