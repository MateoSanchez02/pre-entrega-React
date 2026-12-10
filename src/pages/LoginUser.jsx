
import { useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { AuthContainerWrapper, StyledAuthCard } from "../components/styled/authStyled";

function getFirebaseAuthError(code) {
  switch (code) {
    case "auth/invalid-email":
      return "El formato del correo electrónico no es válido.";
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Correo o contraseña incorrectos.";
    case "auth/email-already-in-use":
      return "Ese correo electrónico ya está registrado.";
    case "auth/weak-password":
      return "La contraseña debe tener al menos 6 caracteres.";
    default:
      return "Ocurrió un error con la autenticación. Intentá nuevamente.";
  }
}

export default function LoginUser() {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Si venía de una ruta protegida, vuelve ahí tras autenticarse
  const redirectTo = location.state?.from?.pathname || "/products";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Completá el correo y la contraseña.");
      return;
    }

    if (isRegister && password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    try {
      setSubmitting(true);
      if (isRegister) {
        await register(email.trim(), password);
      } else {
        await login(email.trim(), password);
      }
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(getFirebaseAuthError(err?.code));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthContainerWrapper>
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={7} lg={5}>
            <StyledAuthCard className="shadow-sm p-4 p-md-5">
              <div className="text-center mb-4">
                <h1 className="h3 fw-bold mb-1">
                  {isRegister ? "Crear cuenta" : "Iniciar sesión"}
                </h1>
                <p className="text-muted small mb-0">
                  {isRegister
                    ? "Registrate para acceder a tu perfil y compras"
                    : "Ingresá a tu cuenta de Santa Pilcha"}
                </p>
              </div>

              {error && (
                <Alert variant="danger" className="py-2 small">
                  {error}
                </Alert>
              )}

              <Form onSubmit={handleSubmit} noValidate>
                <Form.Group className="mb-3" controlId="authEmail">
                  <Form.Label className="fw-medium">Correo electrónico</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="nombre@ejemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="authPassword">
                  <Form.Label className="fw-medium">Contraseña</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Mínimo 6 caracteres"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Form.Group>

                {isRegister && (
                  <Form.Group className="mb-4" controlId="authConfirmPassword">
                    <Form.Label className="fw-medium">
                      Confirmar contraseña
                    </Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Repetí la contraseña"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </Form.Group>
                )}

                <div className="d-grid mb-3">
                  <Button
                    type="submit"
                    variant="dark"
                    size="lg"
                    disabled={submitting}
                  >
                    {submitting
                      ? isRegister
                        ? "Creando cuenta..."
                        : "Ingresando..."
                      : isRegister
                      ? "Registrarse"
                      : "Ingresar"}
                  </Button>
                </div>
              </Form>

              <div className="text-center pt-2 border-top">
                <span className="text-muted small">
                  {isRegister ? "¿Ya tenés cuenta?" : "¿Todavía no tenés cuenta?"}{" "}
                </span>
                <Button
                  variant="link"
                  className="p-0 align-baseline small fw-semibold text-dark text-decoration-none"
                  onClick={() => {
                    setError("");
                    setIsRegister((prev) => !prev);
                  }}
                >
                  {isRegister ? "Iniciar sesión" : "Crear una cuenta"}
                </Button>
              </div>
            </StyledAuthCard>
          </Col>
        </Row>
      </Container>
    </AuthContainerWrapper>
  );
}
