
import { Navbar as BsNavbar, Nav, Container, Button, Badge } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext"; 

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart = [] } = useCart();
  const navigate = useNavigate();

  const totalItems = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  return (
    <BsNavbar bg="dark" variant="dark" expand="lg" className="mb-4 shadow-sm">
      <Container>
        <BsNavbar.Brand as={Link} to="/" className="fw-bold">
          Santa Pilcha
        </BsNavbar.Brand>

        <BsNavbar.Toggle aria-controls="main-navbar" />

        <BsNavbar.Collapse id="main-navbar">
          <Nav className="me-auto gap-lg-2">
            <Nav.Link as={Link} to="/">
              Inicio
            </Nav.Link>
            <Nav.Link as={Link} to="/products">
              Catálogo
            </Nav.Link>

            {user && (
              <>
                <Nav.Link as={Link} to="/profile">
                  Mi Perfil
                </Nav.Link>
                <Nav.Link as={Link} to="/admin">
                  Panel de Gestión
                </Nav.Link>
              </>
            )}
          </Nav>

          <Nav className="align-items-lg-center gap-2 mt-3 mt-lg-0">
            <Button
              as={Link}
              to="/cart"
              variant="outline-light"
              size="sm"
              className="d-inline-flex align-items-center gap-2"
            >
              <span>Carrito</span>
              <Badge bg="light" text="dark">
                {totalItems}
              </Badge>
            </Button>

            {user ? (
              <Button
                variant="secondary"
                size="sm"
                onClick={handleLogout}
              >
                Cerrar sesión
              </Button>
            ) : (
              <Button
                as={Link}
                to="/login"
                variant="light"
                size="sm"
                className="fw-semibold"
              >
                Iniciar sesión
              </Button>
            )}
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
}
