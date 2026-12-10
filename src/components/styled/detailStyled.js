
import styled from "styled-components";
import { Card } from "react-bootstrap";

export const DetailCard = styled(Card)`
  border: 1px solid #e9ecef;
  border-radius: 0.75rem;
  overflow: hidden;
  background-color: #ffffff;
`;

export const DetailImageBox = styled.div`
  background-color: #f8f9fa;
  height: 100%;
  min-height: 360px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    max-height: 520px;
    object-fit: cover;
  }
`;

export const DetailPrice = styled.div`
  font-size: 1.75rem;
  font-weight: 700;
  color: #212529;
`;
