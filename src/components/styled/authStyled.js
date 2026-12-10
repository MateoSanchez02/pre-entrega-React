
import styled from "styled-components";
import { Card } from "react-bootstrap";

export const AuthContainerWrapper = styled.div`
  min-height: calc(100vh - 220px);
  display: flex;
  align-items: center;
  padding: 1.5rem 0;
`;

export const StyledAuthCard = styled(Card)`
  border: 1px solid #e9ecef;
  border-radius: 0.75rem;
  background-color: #ffffff;
`;
