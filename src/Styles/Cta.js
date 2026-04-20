import styled from "styled-components";

export const Section = styled.section`
  padding: 40px 20px;
  background: #f5f9fc;
`;

export const Container = styled.div`
  max-width: 650px;
  margin: 0 auto;
  text-align: center;
`;

export const Text = styled.p`
  font-size: 20px;
  margin-bottom: 18px;
  line-height: 1.6;
`;

export const Button = styled.button`
  background: #3f779d;
  border: none;
  padding: 12px 24px;
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  border-radius: 8px;

  transition: all 0.25s ease;

  &:hover {
    background: #064473;
    transform: translateY(-2px);
  }
`;