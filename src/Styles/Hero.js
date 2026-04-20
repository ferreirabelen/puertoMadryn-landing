import styled from "styled-components";
import bg from "../img/background.jpg";

export const Container = styled.section`
  min-height: 85vh;
  background: linear-gradient(
      rgba(237, 243, 247, 0.70),
      rgba(194, 220, 239, 0.7)
    ),
    url(${bg});
  background-size: cover;
  background-position: center;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 50px 20px;
`;

export const Content = styled.div`
  text-align: center;
  max-width: 700px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

/* LOGO */
export const Logo = styled.img`
  width: 200px;
  margin-bottom: 14px;

  @media (min-width: 768px) {
    width: 260px;
  }

  @media (min-width: 1024px) {
    width: 300px;
  }
`;

export const Title = styled.h1`
  font-size: 34px;
  font-weight: 700;
  line-height: 1.1;
  margin: 8px 0 12px;
  color: #064473;

  @media (min-width: 768px) {
    font-size: 44px;
  }

  @media (min-width: 1024px) {
    font-size: 42px;
  }
`;

export const Subtitle = styled.h2`
  font-size: 16px;
  color: #064473;
  margin-bottom: 20px;
  letter-spacing: 0.5px;

  @media (min-width: 768px) {
    font-size: 17px;
  }

  @media (min-width: 1024px) {
    font-size: 18px;
  }
`;

export const InfoRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 24px;
  flex-wrap: wrap;
`;

export const InfoItem = styled.div`
  background: rgba(255, 255, 255, 0.25);
  padding: 10px 16px;
  border-radius: 10px;
  backdrop-filter: blur(6px);

  font-size: 14px;
  font-weight: 700;
  color: #064473;

  box-shadow: 0 4px 12px rgba(2, 24, 48, 0.1);

  @media (min-width: 768px) {
    font-size: 14px;
  }
`;

export const Button = styled.button`
  background: #3f779d;
  border: none;
  padding: 14px 28px;
  color: white;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  border-radius: 8px;

  transition: all 0.25s ease;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);

  &:hover {
    background: #064473;
    transform: translateY(-2px);
  }

  @media (min-width: 768px) {
    font-size: 14px;
  }
`;