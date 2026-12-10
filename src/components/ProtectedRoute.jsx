
import { Container, Spinner } from "react-bootstrap";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, authLoading } = useAuth();
  const location = useLocation();

  if (authLoading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" role="status" variant="dark" />
        <p className="text-muted mt-3 mb-0">Verificando sesión...</p>
      </Container>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
