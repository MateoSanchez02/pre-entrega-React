
import { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Button,
  Badge,
  Spinner,
  Alert,
  Form,
} from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  DetailCard,
  DetailImageBox,
  DetailPrice,
} from "../components/styled/detailStyled";

// Como los productos vienen de un archivo json, se toma id de la URL con "useParams()", lo que permite buscar el producto
//elegir cantidad y se agrega por medio de useCart()
export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError("");
    setAddedFeedback(false);
    setQuantity(1);

    fetch("/products.json")
      .then((res) => {
        if (!res.ok) throw new Error("No se pudo cargar el producto.");
        return res.json();
      })
      .then((data) => {
        const found = data.find((item) => String(item.id) === String(id));
        if (!found) {
          setError("No encontramos el producto solicitado.");
        } else {
          setProduct(found);
        }
      })
      .catch((err) => {
        setError(err.message || "Error al obtener el detalle del producto.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    if (!product || typeof addToCart !== "function") return;
    addToCart(product, quantity);
    setAddedFeedback(true);
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" role="status" variant="dark" />
        <p className="text-muted mt-3 mb-0">Cargando producto...</p>
      </Container>
    );
  }

  if (error || !product) {
    return (
      <Container className="py-5">
        <Alert variant="danger" className="mb-3">
          {error || "Producto no disponible."}
        </Alert>
        <Button as={Link} to="/products" variant="dark">
          Volver al catálogo
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-2">
      <div className="mb-3">
        <Button
          as={Link}
          to="/products"
          variant="link"
          className="text-dark text-decoration-none px-0"
        >
          &larr; Volver al catálogo
        </Button>
      </div>

      <DetailCard className="shadow-sm">
        <Row className="g-0">
          <Col md={6}>
            <DetailImageBox>
              <img src={product.image} alt={product.name} />
            </DetailImageBox>
          </Col>

          <Col md={6} className="p-4 p-lg-5 d-flex flex-column">
            {product.category && (
              <div className="mb-2">
                <Badge bg="secondary" className="fw-normal text-uppercase">
                  {product.category}
                </Badge>
              </div>
            )}

            <h1 className="h2 fw-bold mb-2">{product.name}</h1>

            <DetailPrice className="mb-3">
              ${Number(product.price).toLocaleString("es-AR")}
            </DetailPrice>

            <p className="text-muted mb-4">
              {product.description ||
                "Prenda confeccionada con materiales seleccionados para uso diario y calce cómodo."}
            </p>

            <div className="mt-auto">
              <Row className="g-3 align-items-end mb-3">
                <Col xs={4} sm={3}>
                  <Form.Group controlId="detailQuantity">
                    <Form.Label className="small fw-semibold">
                      Cantidad
                    </Form.Label>
                    <Form.Control
                      type="number"
                      min={1}
                      max={product.stock || 99}
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, Number(e.target.value) || 1))
                      }
                    />
                  </Form.Group>
                </Col>

                <Col xs={8} sm={9}>
                  <div className="d-grid">
                    <Button
                      variant="dark"
                      size="lg"
                      onClick={handleAddToCart}
                    >
                      Agregar al carrito
                    </Button>
                  </div>
                </Col>
              </Row>

              {addedFeedback && (
                <Alert
                  variant="success"
                  className="py-2 d-flex align-items-center justify-content-between mb-0"
                >
                  <span className="small">
                    Agregado al carrito ({quantity}{" "}
                    {quantity === 1 ? "unidad" : "unidades"}).
                  </span>
                  <Button
                    as={Link}
                    to="/cart"
                    variant="outline-success"
                    size="sm"
                  >
                    Ver carrito
                  </Button>
                </Alert>
              )}
            </div>
          </Col>
        </Row>
      </DetailCard>
    </Container>
  );
}
