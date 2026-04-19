import styled from "styled-components";
import bg from "../img/bg.avif";

export const Container = styled.section`
  min-height: 100vh;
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
    min-height: 80vh;
    padding: 36px 18px;
  }

  @media (max-width: 768px) {
    min-height: 75vh;
    padding: 32px 16px;
    background-position: center top;
  }

  @media (max-width: 480px) {
    min-height: 65vh;
    padding: 24px 12px;
  }
`;

export const Content = styled.div`
  text-align: center;
  max-width: 800px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Logo = styled.img`
  width: 350px;
  margin-bottom: 0;

  @media (max-width: 1400px) {
    width: 300px;
  }

  @media (max-width: 1024px) {
    width: 260px;
  }

  @media (max-width: 768px) {
    width: 180px;
  }

  @media (max-width: 480px) {
    width: 140px;
  }
`;

export const Title = styled.h1`
  font-size: 56px;
  font-weight: 700;
  line-height: 1.1;
  margin: 4px 0 8px;

  @media (max-width: 1400px) {
    font-size: 48px;
  }

  @media (max-width: 1024px) {
    font-size: 40px;
  }

  @media (max-width: 768px) {
    font-size: 34px;
  }

  @media (max-width: 480px) {
    font-size: 28px;
  }
`;

export const Subtitle = styled.h2`
  font-size: 20px;
  color: #064473;
  margin-bottom: 30px;
  cursor: pointer;
  letter-spacing: 1px;
  @media (max-width: 480px) {
    font-size: 14px;
    margin-bottom: 20px;
  }
`;

export const InfoRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  cursor: pointer;
  margin-bottom: 30px;
  flex-wrap: wrap;
`;

export const InfoItem = styled.div`
  background: rgba(255, 255, 255, 0.14);
  padding: 12px 20px;
  border-radius: 12px;
  backdrop-filter: blur(6px);
  font-size: 16px;
  font-weight: 700;
  color: #064473;
  letter-spacing: 0.4px;
  box-shadow: 0 8px 20px rgba(2,24,48,0.12);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
  display: flex;
  align-items: center;
  gap: 10px;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 14px 34px rgba(2,24,48,0.18);
  }
`;

export const Button = styled.button`
  background: #3F779D;
  border: none;
  padding: 16px 32px;
  color: white;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.3s ease;

  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);

  &:hover {
    background: #064473;
    transform: translateY(-2px);
  }

  &:active {
    transform: scale(0.97);
  }

  @media (max-width: 768px) {
    padding: 12px 24px;
    font-size: 14px;
  }

  @media (max-width: 480px) {
    padding: 10px 18px;
    font-size: 13px;
  }
`;