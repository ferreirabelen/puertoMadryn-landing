import styled from "styled-components";
import bg from "../img/aerea.jpeg";

export const Section = styled.section`
  padding: 80px 16px;

  background: linear-gradient(
      rgba(6, 68, 115, 0.3),
      rgba(6, 68, 115, 0.8)
    ),
    url(${bg});

  background-size: cover;
  color: white;
  text-align: center;

  display: flex;
  justify-content: center;
  align-items: center;

  @media (min-width: 768px) {
    background-attachment: fixed;
    padding: 60px 16px;
  }
`;

export const Content = styled.div`
  max-width: 600px;
`;

export const Text = styled.p`
  font-size: 20px;
  margin-bottom: 20px;
  line-height: 1.4;
`;

export const Button = styled.button`
  background: #fff;
  border: none;
  padding: 12px 22px;
  color: #064473;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  border-radius: 8px;

  transition: all 0.25s ease;

  &:hover {
    background: #f5f5f5;
    transform: translateY(-2px);
  }
`;