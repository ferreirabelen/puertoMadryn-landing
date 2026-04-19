import styled from "styled-components";

export const Section = styled.section`
  padding: 80px 20px;
  background: #ffffff;

  @media (max-width: 768px) {
    padding: 60px 16px;
  }

  @media (max-width: 480px) {
    padding: 50px 14px;
  }
`;

export const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  text-align: center;
`;

export const Title = styled.h2`
  font-size: 32px;
  color: #064473;
  margin-bottom: 20px;
  position: relative;

  &::after {
    content: "";
    display: block;
    width: 30%;
    height: 3px;
    background: #e6e9ec;
    margin: 8px auto 0;
    border-radius: 2px;
  }

  @media (max-width: 768px) {
    font-size: 26px;
  }

  @media (max-width: 480px) {
    font-size: 22px;
  }
`;

export const Description = styled.p`
  font-size: 16px;
  color: #6b6b6b;
  max-width: 700px;
  margin: 0 auto 40px;
  line-height: 1.5;

  @media (max-width: 768px) {
    font-size: 15px;
    padding: 0 10px;
  }

  @media (max-width: 480px) {
    font-size: 14px;
  }
`;

export const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  margin-bottom: 40px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled.div`
  background: #f5f9fc;
  padding: 20px;
  border-radius: 12px;
  color: #064473;
  font-size: 15px;
  text-align: center;

  transition: all 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    background: #3f779d;
    color: white;
  }

  @media (max-width: 768px) {
    font-size: 14px;
    padding: 18px;
  }

  @media (max-width: 480px) {
    font-size: 14px;
    padding: 16px;
  }
`;

export const Audience = styled.p`
  font-size: 14px;
  color: #6b6b6b;
  max-width: 750px;
  margin: 0 auto;
  line-height: 1.5;

  @media (max-width: 768px) {
    font-size: 13px;
    padding: 0 10px;
  }
`;