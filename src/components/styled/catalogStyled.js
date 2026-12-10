import styled from "styled-components";
import { Card } from "react-bootstrap";

export const StyledProductCard = styled(Card)`
  height: 100%;
  border: 1px solid #e9ecef;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.12) !important;
  }
`;

export const ImageWrapper = styled.div`
  height: 220px;
  overflow: hidden;
  background-color: #f8f9fa;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  ${StyledProductCard}:hover & img {
    transform: scale(1.05);
  }
`;

export const PriceTag = styled.span`
  font-size: 1.2rem;
  font-weight: 700;
  color: #212529;
`;
