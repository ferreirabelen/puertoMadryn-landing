import styled from "styled-components";

export const Section = styled.section`
  padding: 48px 16px;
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
  margin: 0 auto 8px;
  font-size: 30px;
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
  gap: 24px;
  margin-top: 12px;
  flex-wrap: wrap;
`;

export const LogoImg = styled.img`
  max-width: 120px;
  max-height: 60px;
  object-fit: contain;
  filter: none;
  will-change: transform, filter;
  transition: transform 260ms cubic-bezier(.2,.8,.2,1), filter 260ms cubic-bezier(.2,.8,.2,1);

  /* Hover: only the hovered logo animates (others remain static) */
  &:hover,
  &:focus-visible {
    transform: translateY(-6px) scale(1.08);
    filter: drop-shadow(0 8px 22px rgba(0,0,0,0.22));
    cursor: pointer;
  }

  @media (max-width: 700px) {
    max-width: 100px;
    max-height: 50px;
  }
`;