
import styled from "styled-components";
import { Card } from "react-bootstrap";

export const CartItemCard = styled(Card)`
  border: 1px solid #e9ecef;
  border-radius: 0.65rem;
  transition: box-shadow 0.2s ease;

  &:hover {
    box-shadow: 0 0.25rem 0.75rem rgba(0, 0, 0, 0.08);
  }
`;

export const CartItemThumb = styled.img`
  width: 84px;
  height: 84px;
  object-fit: cover;
  border-radius: 0.5rem;
  background-color: #f8f9fa;
  flex-shrink: 0;
`;

export const SummaryCard = styled(Card)`
  border: 1px solid #e9ecef;
  border-radius: 0.75rem;
  background-color: #f8f9fa;
  position: sticky;
  top: 1.5rem;
`;

export const TotalAmount = styled.span`
  font-size: 1.4rem;
  font-weight: 700;
  color: #212529;
`;
