
import { Container, Row, Col, Button, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  HeroSection,
  HeroSubtitle,
  FeatureCard,
  CategoryBanner,
} from "../components/styled/homeStyled";

export default function HomePage() {
  return (
    <Container className="py-2">
      {/* Hero principal */}
      <HeroSection className="mb-5 shadow-sm">
        <Badge bg="light" text="dark" className="mb-3 text-uppercase fw-semibold">
          Nueva Temporada
        </Badge>

        <h1 className="display-5 fw-bold mb-3">
          Estilo urbano pensado para todos los días
        </h1>

        <HeroSubtitle className="mb-4">
          Descubrí nuestras pilchas. El mejor estilo deportivo lo encontras aca, en Santa Pilcha
        </HeroSubtitle>

        <div className="d-flex flex-wrap gap-3">
          <Button as={Link} to="/products" variant="light" size="lg" className="fw-semibold">
            Ver Catálogo
          </Button>
          <Button as={Link} to="/cart" variant="outline-light" size="lg">
            Mi Carrito
          </Button>
        </div>
      </HeroSection>

      <section className="mb-5">
        <Row className="g-4">
          <Col md={4}>
            <FeatureCard className="p-4 shadow-sm">
              <h2 className="h5 fw-bold mb-2">Envíos a todo el país</h2>
              <p className="text-muted mb-0">
                Recibí tu pedido en la puerta de tu casa con seguimiento en
                tiempo real.
              </p>
            </FeatureCard>
          </Col>

          <Col md={4}>
            <FeatureCard className="p-4 shadow-sm">
              <h2 className="h5 fw-bold mb-2">Cambios sin vueltas</h2>
              <p className="text-muted mb-0">
                Tenés hasta 30 días para cambiar talle o modelo de forma simple y
                rápida.
              </p>
            </FeatureCard>
          </Col>

          <Col md={4}>
            <FeatureCard className="p-4 shadow-sm">
              <h2 className="h5 fw-bold mb-2">Pagos seguros</h2>
              <p className="text-muted mb-0">
                Aboná con tarjetas de crédito, débito o transferencia con total
                protección.
              </p>
            </FeatureCard>
          </Col>
        </Row>
      </section>

      {/* Llamado a la acción hacia el catálogo */}
      <section>
        <CategoryBanner className="p-4 p-md-5">
          <Row className="align-items-center g-3">
            <Col md={8}>
              <h2 className="h4 fw-bold mb-1">
                ¿Buscás renovar tu guardarropa?
              </h2>
              <p className="text-muted mb-0">
                Explorá todas las prendas disponibles en nuestro catálogo
                actualizado.
              </p>
            </Col>
            <Col md={4} className="text-md-end">
              <Button as={Link} to="/products" variant="dark">
                Explorar productos
              </Button>
            </Col>
          </Row>
        </CategoryBanner>
      </section>
    </Container>
  );
}
