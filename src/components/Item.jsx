import { Card, Button, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import { StyledProductCard, ImageWrapper, PriceTag } from "./styled/catalogStyled.js";

export default function Item({ product }) {
  const { id, name, price, category, image } = product;

  return (
    <StyledProductCard className="shadow-sm">
      <Link to={`/products/${id}`} className="text-decoration-none">
        <ImageWrapper>
          <Card.Img variant="top" src={image} alt={name} />
        </ImageWrapper>
      </Link>

      <Card.Body className="d-flex flex-column">
        {category && (
          <div className="mb-2">
            <Badge bg="secondary" className="fw-normal text-uppercase">
              {category}
            </Badge>
          </div>
        )}

        <Card.Title className="fs-6 fw-semibold mb-3">
          <Link
            to={`/products/${id}`}
            className="text-dark text-decoration-none"
          >
            {name}
          </Link>
        </Card.Title>

        <div className="mt-auto pt-2 border-top d-flex align-items-center justify-content-between gap-2">
          <PriceTag>${Number(price).toLocaleString("es-AR")}</PriceTag>

          <Button as={Link} to={`/products/${id}`} variant="dark" size="sm">
            Ver Detalle
          </Button>
        </div>
      </Card.Body>
    </StyledProductCard>
  );
}
