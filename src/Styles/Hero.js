import styled from "styled-components";
import bg from "../img/ballena.avif";

/* CONTAINER */
export const Container = styled.section`
  min-height: 90vh;
  background: linear-gradient(
      rgba(237, 243, 247, 0.85),
      rgba(194, 220, 239, 0.9)
    ),
    url(${bg});
  background-size: cover;
  background-position: center;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 40px 20px;

  @media (max-width: 1024px) {
    min-height: 75vh;
  }

  @media (max-width: 480px) {
    min-height: 60vh;
    padding: 30px 16px;
  }
`;

/* CONTENT */
export const Content = styled.div`
  text-align: center;
  max-width: 760px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

/* LOGO */
export const Logo = styled.img`
  width: 300px;
  margin-bottom: 10px;

  @media (max-width: 1024px) {
    width: 400px;
  }

  @media (max-width: 480px) {
    width: 300px;
  }
`;

/* TITLE */
export const Title = styled.h1`
  font-size: 42px;
  font-weight: 700;
  line-height: 1.1;
  margin: 6px 0 10px;
  color: #064473;

  @media (max-width: 1024px) {
    font-size: 40px;
  }

  @media (max-width: 480px) {
    font-size: 30px;
  }
`;

/* SUBTITLE */
export const Subtitle = styled.h2`
  font-size: 18px;
  color: #064473;
  margin-bottom: 22px;
  letter-spacing: 0.6px;

  @media (max-width: 480px) {
    font-size: 18px;
    font-weight: 700;
  }
`;

/* INFO ROW */
export const InfoRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 14px;
  margin-bottom: 24px;
  flex-wrap: wrap;

  @media (max-width: 480px) {
    flex-direction: column;
    gap: 10px;
  }
`;

/* INFO ITEM */
export const InfoItem = styled.div`
  background: rgba(255, 255, 255, 0.2);
  padding: 10px 18px;
  border-radius: 10px;
  backdrop-filter: blur(6px);

  font-size: 14px;
  font-weight: 700;
  color: #064473;

  box-shadow: 0 6px 16px rgba(2, 24, 48, 0.1);
  
  @media (max-width: 1024px) {
    font-size: 18px;
  }
  @media (max-width: 480px) {
    font-size: 18px;
    padding: 12px 16px;
  }
`;

/* BUTTON */
export const Button = styled.button`
  background: #3f779d;
  border: none;
  padding: 14px 32px;
  color: white;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  border-radius: 8px;

  transition: all 0.25s ease;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);

  &:hover {
    background: #064473;
    transform: translateY(-2px);
  }

  @media (max-width: 1024px) {
    font-size: 18px;
  }
  @media (max-width: 480px) {
    width: 100%;
    max-width: 280px;
    padding: 16px;
  }
`;