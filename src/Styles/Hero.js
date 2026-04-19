import styled from "styled-components";
import bg from "../img/ballena.avif";

export const Container = styled.section`
  min-height: 90vh;
  height: auto;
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
  color: white;
  padding: 40px 20px;

  @media (max-width: 1200px) {
    min-height: 75vh;
    padding: 36px 18px;
  }

  @media (max-width: 768px) {
    min-height: 70vh;
    padding: 28px 14px;
    background-position: center top;
  }

  @media (max-width: 480px) {
    min-height: 60vh;
    padding: 20px 10px;
  }
`;

export const Content = styled.div`
  text-align: center;
  max-width: 760px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Logo = styled.img`
  width: 300px;
  margin-bottom: 0;

  @media (max-width: 1400px) {
    width: 220px;
  }

  @media (max-width: 1024px) {
    width: 200px;
  }

  @media (max-width: 768px) {
    width: 160px;
  }

  @media (max-width: 480px) {
    width: 120px;
  }
`;

export const Title = styled.h1`
  font-size: 44px;
  font-weight: 700;
  line-height: 1.1;
  margin: 4px 0 8px;

  @media (max-width: 1400px) {
    font-size: 40px;
  }

  @media (max-width: 1024px) {
    font-size: 34px;
  }

  @media (max-width: 768px) {
    font-size: 28px;
  }

  @media (max-width: 480px) {
    font-size: 22px;
  }
`;

export const Subtitle = styled.h2`
  font-size: 18px;
  color: #064473;
  margin-bottom: 30px;
  cursor: pointer;
  letter-spacing: 1px;
  @media (max-width: 480px) {
    font-size: 13px;
    margin-bottom: 20px;
  }
`;

export const InfoRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 14px;
  cursor: pointer;
  margin-bottom: 22px;
  flex-wrap: wrap;
`;

export const InfoItem = styled.div`
  background: rgba(255, 255, 255, 0.14);
  padding: 10px 16px;
  border-radius: 10px;
  backdrop-filter: blur(6px);
  font-size: 14px;
  font-weight: 700;
  color: #064473;
  letter-spacing: 0.3px;
  box-shadow: 0 6px 16px rgba(2,24,48,0.10);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(2,24,48,0.14);
  }
`;

export const Button = styled.button`
  background: #3F779D;
  border: none;
  padding: 12px 28px;
  color: white;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.25s ease;

  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);

  &:hover {
    background: #064473;
    transform: translateY(-2px);
  }

  &:active {
    transform: scale(0.98);
  }

  @media (max-width: 768px) {
    padding: 10px 22px;
    font-size: 14px;
  }

  @media (max-width: 480px) {
    padding: 8px 16px;
    font-size: 13px;
  }
`;