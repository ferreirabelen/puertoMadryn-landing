import styled from "styled-components";

export const Section = styled.section`
  padding: 60px 20px;
  background: #ffffff;
`;

export const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  text-align: center;
`;

export const Title = styled.h2`
  font-size: 28px;
  color: #064473;
  margin-bottom: 20px;
  display: inline-block;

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

  @media (min-width: 1024px) {
    font-size: 36px;
  }
`;

export const Description = styled.p`
  font-size: 16.5px;
  color: #444;
  max-width: 650px;
  margin: 0 auto 30px;
  line-height: 1.6;

  @media (min-width: 768px) {
    font-size: 17px;
  }

  @media (min-width: 1024px) {
    font-size: 18px;
  }
`;

export const Cards = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 30px;

  @media (min-width: 768px) {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
  }
`;

export const Card = styled.a`
  display: inline-block;
  background: linear-gradient(180deg, #f5f9fc 0%, #eaf4fb 100%);
  padding: 12px 18px;
  border-radius: 12px;
  color: #064473;
  font-size: 16px;
  text-align: center;
  width: 100%;
  box-sizing: border-box;
  cursor: pointer;
  text-decoration: none;
  border: 1px solid transparent;
  box-shadow: 0 2px 6px rgba(6,68,115,0.06);

  transition: transform 0.18s ease, background 0.18s ease, color 0.18s ease;

  &:hover,
  &:focus {
    transform: translateY(-3px);
    background: #3f779d;
    color: #ffffff;
    border-color: rgba(255,255,255,0.06);
  }

  &:focus {
    outline: 3px solid rgba(63,119,157,0.18);
    outline-offset: 2px;
  }

  @media (min-width: 768px) {
    width: auto ;
    font-size: 16.5px;
    padding: 14px 20px;
  }
`;

export const Audience = styled.p`
  font-size: 14.5px;
  color: #666;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;

  @media (min-width: 768px) {
    font-size: 15px;
  }
`;