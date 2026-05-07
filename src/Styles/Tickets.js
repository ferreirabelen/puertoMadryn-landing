import styled from "styled-components";

export const Section = styled.section`
  padding: 60px 16px;
  background: #f5f9fc;
`;

export const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
`;

export const Title = styled.h2`
  text-align: center;
  font-size: 28px;
  color: #064473;
  margin-bottom: 10px;
  width: fit-content;
  margin: 0 auto 10px;

  &::after {
    content: "";
    display: block;
    width: 100%;
    height: 3px;
    background: #e6e9ec;
    margin: 8px auto 0;
    border-radius: 2px;
  }

  @media (min-width: 768px) {
    font-size: 32px;
  }
`;

export const Subtitle = styled.p`
  text-align: center;
  color: #41546b;
  max-width: 600px;
  margin: 0 auto 30px;
  font-size: 16px;
  line-height: 1.6;
`;

export const Cards = styled.div`
  display: grid;
  gap: 14px;
  margin-bottom: 32px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const Card = styled.div`
  background: white;
  padding: 18px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 8px 20px rgba(24, 75, 135, 0.06);
  cursor: pointer;

  h3 {
    color: #064473;
    margin-bottom: 8px;
    font-size: 18px;
  }

  p {
    color: #5f6e85;
    line-height: 1.5;
    font-size: 14px;
  }
`;

export const Button = styled.button`
  display: block;
  margin: 0 auto;
  background: #3f779d;
  border: none;
  padding: 14px 28px;
  color: white;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.25s ease;

  &:hover {
    background: #064473;
    transform: translateY(-2px);
  }
`;