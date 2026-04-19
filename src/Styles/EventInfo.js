import styled from 'styled-components';

export const Section = styled.section`
  padding: 70px 16px;
  background: #ffffff;
`;

export const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  text-align: center;
`;

export const Title = styled.h2`
  display: inline-block;
  margin: 0 auto 16px;
  font-size: 32px;
  color: #064473;
  position: relative;

  &::after {
    content: "";
    display: block;
    width: 100%;
    height: 3px;
    background: #e6e9ec;
    margin-top: 6px;
    border-radius: 2px;
  }
`;

export const Description = styled.p`
  font-size: 16px;
  color: #6b6b6b;
  max-width: 680px;
  margin: 0 auto 36px;
`;

export const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  cursor: pointer;
  margin-bottom: 36px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled.div`
  background: #f5f9fc;
  padding: 18px;
  border-radius: 10px;
  color: #064473;
  text-transform: uppercase;

  transition: all 0.22s ease;

  &:hover {
    transform: translateY(-4px);
    background: #3F779D;
    color: white;
  }
`;

export const Audience = styled.p`
  font-size: 14px;
  color: #6b6b6b;
  max-width: 760px;
  margin: 0 auto;
`;