import styled from "styled-components";

export const Section = styled.section`
  padding: 60px 20px;
  background: #064473; /* azul de la paleta */
  color: white;
`;

export const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  text-align: center;
`;

export const Title = styled.h2`
  display: block;
  width: max-content;
  margin: 0 auto 10px;
  font-size: 40px;
  color: #ffffff;
  font-weight: 700;
  position: relative;
  padding-bottom: 10px;

  &::after {
    content: "";
    display: block;
    width: 100%;
    height: 4px;
    background: #e6e9ec;
    margin-top: 8px;
    border-radius: 2px;
  }
`;

export const LogosRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40px;
  margin-top: 18px;
  flex-wrap: wrap;
`;

export const LogoImg = styled.img`
  max-width: 140px;
  max-height: 70px;
  object-fit: contain;
  filter: none;

  will-change: transform, opacity;
  /* subtle modern micro-animation: gentle float + tiny scale for elegance */
  animation: floatScale 3.6s ease-in-out infinite;

  @keyframes floatScale {
    0% { transform: translateY(0) scale(1); }
    25% { transform: translateY(-6px) scale(1.03); }
    50% { transform: translateY(0) scale(1); }
    75% { transform: translateY(4px) scale(0.995); }
    100% { transform: translateY(0) scale(1); }
  }

  @media (max-width: 700px) {
    max-width: 120px;
    max-height: 60px;
  }
`;