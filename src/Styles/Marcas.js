import styled from "styled-components";
import bg from "../img/ciudad-muelle.jpg";


export const Section = styled.section`
  padding: 60px 16px;

  background: linear-gradient(
      rgba(6, 68, 115, 0.3),
      rgba(6, 68, 115, 0.8)
    ),
    url(${bg});

  background-size: cover;
  background-position: center;

  color: white;

  @media (min-width: 768px) {
    background-attachment: fixed;
  }
`;

export const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  text-align: center;
`;

export const Title = styled.h2`
  display: inline-block;
  margin-bottom: 16px;
  font-size: 26px;
  color: #ffffff;
  font-weight: 700;
  position: relative;
  padding-bottom: 8px;

  &::after {
    content: "";
    display: block;
    width: 100%;
    height: 3px;
    background: #e6e9ec;
    margin-top: 6px;
    border-radius: 2px;
  }

  @media (min-width: 768px) {
    font-size: 30px;
  }

  @media (min-width: 1024px) {
    font-size: 34px;
  }
`;

export const LogosRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-top: 16px;
  flex-wrap: wrap;
`;

export const LogoImg = styled.img`
  max-width: 130px;
  max-height: 70px;
  object-fit: contain;

  transition: transform 0.25s ease, filter 0.25s ease;

  &:hover {
    transform: translateY(-4px) scale(1.05);
    filter: drop-shadow(0 6px 18px rgba(0,0,0,0.2));
    cursor: pointer;
  }

  @media (min-width: 768px) {
    max-width: 140px;
  }

  @media (min-width: 1024px) {
    max-width: 140px;
  }
`;