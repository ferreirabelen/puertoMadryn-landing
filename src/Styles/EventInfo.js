import styled from 'styled-components';

export const Section = styled.section`
  padding: 100px 20px;
  background: #ffffff;
`;

export const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  text-align: center;
`;

export const Title = styled.h2`
  display: inline-block;
  margin: 0 auto 20px;
  font-size: 40px;
  color: #064473;
  position: relative;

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

export const Description = styled.p`
  font-size: 18px;
  color: #6b6b6b;
  max-width: 700px;
  margin: 0 auto 50px;
`;

export const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  cursor: pointer;
  margin-bottom: 50px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled.div`
  background: #f5f9fc;
  padding: 25px;
  border-radius: 12px;
  font-weight: 500;
  color: #064473;
  text-transform: uppercase;

  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    background: #3F779D;
    color: white;
  }
`;

export const Audience = styled.p`
  font-size: 16px;
  color: #6b6b6b;
  max-width: 800px;
  margin: 0 auto;
`;