import styled from "styled-components";

export const Section = styled.section`
  padding: 40px 20px;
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

  @media (max-width: 1024px) {
    font-size: 40px;
  }

  @media (max-width: 480px) {
    font-size: 30px;
  }
`;

export const Description = styled.p`
  font-size: 16px;
  color: #6b6b6b;
  max-width: 700px;
  margin: 0 auto 40px;
  line-height: 1.5;

  @media (max-width: 1024px) {
    font-size: 20px;
  }

  @media (max-width: 480px) {
    font-size: 18px;
  }
`;


export const Cards = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
  margin-bottom: 40px;

  @media (max-width: 1024px) {
     flex-direction: column;
    align-items: stretch;
    gap: 16px;
    margin-bottom: 28px;
    padding: 0 8px;
  }
`;

export const Card = styled.div`
  background: #f5f9fc;
  padding: 24px;
  border-radius: 14px;
  color: #064473;
  font-size: 16px;
  text-align: center;

  transition: all 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    background: #3f779d;
    color: white;
  }
  @media (max-width: 600px) {
    width: 100%;
    max-width: none;
    padding: 18px 16px;
    box-sizing: border-box;
  }

  @media (max-width: 1024px) {
    font-size: 20px;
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