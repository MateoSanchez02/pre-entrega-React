
import { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Table,
  Badge,
  Alert,
  Spinner,
} from "react-bootstrap";
import { useAuth } from "../context/AuthContext";
import { AccountCard, AdminThumb, StatBox } from "../components/styled/accountStyled";

const INITIAL_FORM = {
  name: "",
  price: "",
  category: "",
  image: "",
  description: "",
};

export default function AdminPage() {
  const { user } = useAuth();

  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  useEffect(() => {
    fetch("/products.json")
      .then((res) => {
        if (!res.ok) throw new Error("No se pudieron cargar los productos.");
        return res.json();
      })
      .then((data) => setProducts(data))
      .catch((err) =>
        setFeedback({ type: "danger", text: err.message || "Error al cargar." })
      )
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFeedback({ type: "", text: "" });

    if (!formData.name.trim() || Number(formData.price) <= 0) {
      setFeedback({
        type: "danger",
        text: "Ingresá un nombre válido y un precio mayor a 0.",
      });
      return;
    }

    if (editingId !== null) {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...item, ...formData, price: Number(formData.price) }
            : item
        )
      );
      setFeedback({ type: "success", text: "Producto actualizado correctamente." });
      setEditingId(null);
    } else {
      const newProduct = {
        id: Date.now(),
        name: formData.name.trim(),
        price: Number(formData.price),
        category: formData.category.trim() || "General",
        image:
          formData.image.trim() ||
          "https://via.placeholder.com/300x300?text=Santa+Pilcha",
        description: formData.description.trim(),
      };
      setProducts((prev) => [newProduct, ...prev]);
      setFeedback({ type: "success", text: "Producto agregado al listado." });
    }

    setFormData(INITIAL_FORM);
  };

  const handleEdit = (product) => {
    setFeedback({ type: "", text: "" });
    setEditingId(product.id);
    setFormData({
      name: product.name || "",
      price: product.price || "",
      category: product.category || "",
      image: product.image || "",
      description: product.description || "",
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(INITIAL_FORM);
    setFeedback({ type: "", text: "" });
  };

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
    if (editingId === id) {
      handleCancelEdit();
    }
    setFeedback({ type: "warning", text: "Producto eliminado del listado." });
  };

  return (
    <Container className="py-2">
      {/* Encabezado */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-2">
        <div>
          <h1 className="h2 fw-bold mb-1">Panel de Gestión</h1>
          <p className="text-muted mb-0">
            Administración de catálogo • Sesión:{" "}
            <span className="fw-medium">{user?.email}</span>
          </p>
        </div>

        <StatBox className="px-3 py-2">
          <span className="text-muted small me-2">Total productos:</span>
          <Badge bg="dark">{products.length}</Badge>
        </StatBox>
      </div>

      {feedback.text && (
        <Alert
          variant={feedback.type}
          dismissible
          onClose={() => setFeedback({ type: "", text: "" })}
          className="py-2 small"
        >
          {feedback.text}
        </Alert>
      )}

      <Row className="g-4">
        {/* Formulario Alta / Edición */}
        <Col lg={4}>
          <AccountCard className="p-4 shadow-sm">
            <h2 className="h5 fw-bold mb-3">
              {editingId !== null ? "Editar producto" : "Nuevo producto"}
            </h2>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="adminName">
                <Form.Label className="small fw-semibold">Nombre</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="Ej. Buzo Oversize Negro"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Row className="g-2 mb-3">
                <Col xs={6}>
                  <Form.Group controlId="adminPrice">
                    <Form.Label className="small fw-semibold">Precio</Form.Label>
                    <Form.Control
                      type="number"
                      name="price"
                      min={1}
                      placeholder="25000"
                      value={formData.price}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col xs={6}>
                  <Form.Group controlId="adminCategory">
                    <Form.Label className="small fw-semibold">
                      Categoría
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="category"
                      placeholder="Remeras, Buzos..."
                      value={formData.category}
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3" controlId="adminImage">
                <Form.Label className="small fw-semibold">
                  URL de imagen
                </Form.Label>
                <Form.Control
                  type="url"
                  name="image"
                  placeholder="https://..."
                  value={formData.image}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="adminDescription">
                <Form.Label className="small fw-semibold">
                  Descripción
                </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  name="description"
                  placeholder="Detalles de talle, tela o corte..."
                  value={formData.description}
                  onChange={handleChange}
                />
              </Form.Group>

              <div className="d-grid gap-2">
                <Button type="submit" variant="dark">
                  {editingId !== null ? "Guardar cambios" : "Agregar producto"}
                </Button>
                {editingId !== null && (
                  <Button
                    type="button"
                    variant="outline-secondary"
                    onClick={handleCancelEdit}
                  >
                    Cancelar edición
                  </Button>
                )}
              </div>
            </Form>
          </AccountCard>
        </Col>

        {/* Listado de productos */}
        <Col lg={8}>
          <AccountCard className="p-4 shadow-sm">
            <h2 className="h5 fw-bold mb-3">Listado de prendas</h2>

            {loading ? (
              <div className="text-center py-4">
                <Spinner animation="border" variant="dark" size="sm" />
              </div>
            ) : products.length === 0 ? (
              <p className="text-muted mb-0">
                No hay productos cargados en el panel.
              </p>
            ) : (
              <Table responsive hover className="align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Producto</th>
                    <th>Categoría</th>
                    <th>Precio</th>
                    <th className="text-end">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <AdminThumb src={product.image} alt={product.name} />
                          <span className="fw-medium">{product.name}</span>
                        </div>
                      </td>
                      <td>
                        <Badge bg="secondary" className="fw-normal">
                          {product.category || "Sin categoría"}
                        </Badge>
                      </td>
                      <td className="fw-semibold">
                        ${Number(product.price).toLocaleString("es-AR")}
                      </td>
                      <td className="text-end">
                        <div className="d-inline-flex gap-2">
                          <Button
                            variant="outline-dark"
                            size="sm"
                            onClick={() => handleEdit(product)}
                          >
                            Editar
                          </Button>
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => handleDelete(product.id)}
                          >
                            Eliminar
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </AccountCard>
        </Col>
      </Row>
    </Container>
  );
}
