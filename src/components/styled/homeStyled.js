
import styled from "styled-components";
import { Card } from "react-bootstrap";

export const HeroSection = styled.section`
  background: linear-gradient(135deg, #212529 0%, #343a40 100%);
  color: #ffffff;
  border-radius: 1rem;
  padding: 4rem 2rem;

  @media (max-width: 576px) {
    padding: 2.75rem 1.25rem;
  }
`;

export const HeroSubtitle = styled.p`
  color: #ced4da;
  font-size: 1.1rem;
  max-width: 540px;
`;

export const FeatureCard = styled(Card)`
  height: 100%;
  border: 1px solid #e9ecef;
  border-radius: 0.75rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.08);
  }
`;

export const CategoryBanner = styled(Card)`
  border: 1px solid #e9ecef;
  border-radius: 0.75rem;
  background-color: #f8f9fa;
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &:hover {
    border-color: #212529;
    background-color: #ffffff;
  }
`;
