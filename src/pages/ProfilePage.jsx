
import { useState } from "react";
import { Container, Row, Col, Button, Badge, Alert } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { AccountCard, AvatarBadge } from "../components/styled/accountStyled";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setError("");
    try {
      setLoggingOut(true);
      await logout();
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err?.message || "No se pudo cerrar la sesión.");
    } finally {
      setLoggingOut(false);
    }
  };

  const initial = user?.email ? user.email.charAt(0) : "U";

  return (
    <Container className="py-3">
      <Row className="justify-content-center">
        <Col xs={12} md={9} lg={7}>
          <AccountCard className="shadow-sm p-4 p-md-5">
            <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 pb-4 mb-4 border-bottom">
              <div className="d-flex align-items-center gap-3">
                <AvatarBadge>{initial}</AvatarBadge>
                <div>
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <h1 className="h4 fw-bold mb-0">Mi Perfil</h1>
                    <Badge bg="success" className="fw-normal">
                      Activo
                    </Badge>
                  </div>
                  <p className="text-muted mb-0">
                    {user?.email || "Usuario autenticado"}
                  </p>
                </div>
              </div>

              <Button
                variant="outline-danger"
                size="sm"
                onClick={handleLogout}
                disabled={loggingOut}
              >
                {loggingOut ? "Saliendo..." : "Cerrar sesión"}
              </Button>
            </div>

            {error && (
              <Alert variant="danger" className="py-2 small">
                {error}
              </Alert>
            )}

            <div className="mb-4">
              <h2 className="h6 text-uppercase text-muted fw-semibold mb-3">
                Datos de cuenta
              </h2>

              <div className="d-flex justify-content-between py-2 border-bottom">
                <span className="text-muted small">Correo electrónico</span>
                <span className="fw-medium small">{user?.email || "-"}</span>
              </div>

              <div className="d-flex justify-content-between py-2 border-bottom">
                <span className="text-muted small">ID de usuario</span>
                <span className="text-muted small font-monospace">
                  {user?.uid || "-"}
                </span>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2 pt-2">
              <Button as={Link} to="/products" variant="dark">
                Ir al catálogo
              </Button>
              <Button as={Link} to="/cart" variant="outline-dark">
                Ver mi carrito
              </Button>
            </div>
          </AccountCard>
        </Col>
      </Row>
    </Container>
  );
}
