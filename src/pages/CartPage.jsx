
import { Container, Row, Col, Button, Alert, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  CartItemCard,
  CartItemThumb,
  SummaryCard,
  TotalAmount,
} from "../components/styled/cartStyled";

export default function CartPage() {
  // Ajustá los nombres según lo que exponga tu CartContext
  const {
    cart = [],
    removeFromCart,
    clearCart,
    addToCart,
    decreaseQuantity,
  } = useCart();

  const totalUnits = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);
  const totalPrice = cart.reduce(
    (acc, item) => acc + Number(item.price) * (item.quantity || 1),
    0
  );

  if (cart.length === 0) {
    return (
      <Container className="py-5">
        <Alert variant="light" className="border text-center py-5 shadow-sm">
          <h2 className="h4 fw-bold mb-2">Tu carrito está vacío</h2>
          <p className="text-muted mb-4">
            La pilcha no se va a comprar sola! Agrega prendas al carrito.
          </p>
          <Button as={Link} to="/products" variant="dark">
            Ir al catálogo
          </Button>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-2">
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center mb-4 gap-2">
        <div>
          <h1 className="h2 fw-bold mb-1">Carrito de compras</h1>
          <p className="text-muted mb-0">
            Tenés <Badge bg="dark">{totalUnits}</Badge>{" "}
            {totalUnits === 1 ? "prenda seleccionada" : "prendas seleccionadas"}
          </p>
        </div>

        {typeof clearCart === "function" && (
          <Button variant="outline-danger" size="sm" onClick={clearCart}>
            Vaciar carrito
          </Button>
        )}
      </div>

      <Row className="g-4">
        <Col lg={8}>
          <div className="d-flex flex-column gap-3">
            {cart.map((item) => {
              const qty = item.quantity || 1;
              const subtotal = Number(item.price) * qty;

              return (
                <CartItemCard key={item.id} className="p-3">
                  <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
                    <div className="d-flex align-items-center gap-3">
                      <CartItemThumb src={item.image} alt={item.name} />
                      <div>
                        <h2 className="h6 fw-semibold mb-1">
                          <Link
                            to={`/products/${item.id}`}
                            className="text-dark text-decoration-none"
                          >
                            {item.name}
                          </Link>
                        </h2>
                        <span className="text-muted small d-block">
                          Precio unitario: $
                          {Number(item.price).toLocaleString("es-AR")}
                        </span>
                      </div>
                    </div>

                    <div className="d-flex align-items-center justify-content-between justify-content-sm-end gap-3">
                      <div className="d-flex align-items-center gap-2">
                        {typeof decreaseQuantity === "function" && (
                          <Button
                            variant="outline-secondary"
                            size="sm"
                            onClick={() => decreaseQuantity(item.id)}
                          >
                            -
                          </Button>
                        )}
                        <span className="fw-semibold px-1">{qty}</span>
                        {typeof addToCart === "function" && (
                          <Button
                            variant="outline-secondary"
                            size="sm"
                            onClick={() => addToCart(item)}
                          >
                            +
                          </Button>
                        )}
                      </div>

                      <span className="fw-bold">
                        ${subtotal.toLocaleString("es-AR")}
                      </span>

                      {typeof removeFromCart === "function" && (
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Eliminar ${item.name}`}
                        >
                          Eliminar
                        </Button>
                      )}
                    </div>
                  </div>
                </CartItemCard>
              );
            })}
          </div>
        </Col>

        <Col lg={4}>
          <SummaryCard className="p-4">
            <h2 className="h5 fw-bold mb-3">Resumen de compra</h2>

            <div className="d-flex justify-content-between text-muted mb-2">
              <span>Productos ({totalUnits})</span>
              <span>${totalPrice.toLocaleString("es-AR")}</span>
            </div>

            <div className="d-flex justify-content-between text-muted mb-3">
              <span>Envío</span>
              <span className="text-success fw-medium">Gratis</span>
            </div>

            <hr />

            <div className="d-flex justify-content-between align-items-center mb-4">
              <span className="fw-semibold">Total</span>
              <TotalAmount>${totalPrice.toLocaleString("es-AR")}</TotalAmount>
            </div>

            <div className="d-grid gap-2">
              <Button variant="dark" size="lg">
                Finalizar compra
              </Button>
              <Button as={Link} to="/products" variant="outline-secondary">
                Seguir comprando
              </Button>
            </div>
          </SummaryCard>
        </Col>
      </Row>
    </Container>
  );
}
