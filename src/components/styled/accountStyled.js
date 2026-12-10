
import styled from "styled-components";
import { Card } from "react-bootstrap";

export const AccountCard = styled(Card)`
  border: 1px solid #e9ecef;
  border-radius: 0.75rem;
  background-color: #ffffff;
`;

export const AvatarBadge = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-color: #212529;
  color: #ffffff;
  font-size: 1.5rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  text-transform: uppercase;
`;

export const AdminThumb = styled.img`
  width: 48px;
  height: 48px;
  object-fit: cover;
  border-radius: 0.4rem;
  background-color: #f8f9fa;
`;

export const StatBox = styled(Card)`
  border: 1px solid #e9ecef;
  border-radius: 0.75rem;
  background-color: #f8f9fa;
`;
