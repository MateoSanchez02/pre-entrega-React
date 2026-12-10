
import { useState, useEffect } from "react";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import Item from "../components/Item";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/products.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Error al cargar el catálogo de productos");
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" role="status" variant="dark" />
        <p className="mt-3 text-muted mb-0">Cargando productos...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-4">
        <Alert variant="danger" className="text-center">
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-2">
      <div className="mb-4">
        <h1 className="h2 fw-bold mb-1">Catálogo de Productos</h1>
        <p className="text-muted mb-0">
          Explorá todas las prendas disponibles en Santa Pilcha.
        </p>
      </div>

      {products.length === 0 ? (
        <Alert variant="info">No hay productos disponibles por el momento.</Alert>
      ) : (
        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
          {products.map((product) => (
            <Col key={product.id}>
              <Item product={product} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}
