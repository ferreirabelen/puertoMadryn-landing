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

export const Content = styled.div`
  display: grid;
  gap: 30px;
`;

export const Cards = styled.div`
  display: grid;
  gap: 14px;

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

  h3 {
    color: #064473;
    margin-bottom: 8px;
    font-size: 18px;
  }

  p {
    color: #5f6e85;
    margin-bottom: 14px;
    line-height: 1.5;
    font-size: 14px;
  }

  button {
    width: 100%;
  }
`;

export const Button = styled.button`
  background: #3f779d;
  border: none;
  padding: 12px;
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

export const Form = styled.form`
  background: white;
  padding: 20px;
  border-radius: 14px;
  box-shadow: 0 8px 20px rgba(24, 75, 135, 0.06);
`;

export const FormHeader = styled.div`
  margin-bottom: 24px;

  h3 {
    margin: 0 0 6px;
    color: #064473;
    font-size: 20px;
  }

  p {
    margin: 0;
    color: #56657a;
    line-height: 1.5;
    font-size: 14px;
  }
`;

export const FormGrid = styled.div`
  display: grid;
  gap: 14px;
  margin-bottom: 10px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const FormGroup = styled.div`
  margin-bottom: 18px;
`;

export const Label = styled.label`
  display: block;
  margin-bottom: 6px;
  font-size: 13px;
  color: #5f6e85;
  font-weight: 600;
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #d4dceb;
  background: #fafbff;
  font-size: 14px;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: #3f779d;
    box-shadow: 0 0 0 3px rgba(63, 119, 157, 0.12);
  }
`;

export const Select = styled.select`
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #d4dceb;
  background: #fafbff;
  font-size: 14px;
`;

export const SubmitWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 16px;
`;

export const Message = styled.div`
  margin-top: 20px;
  padding: 14px;
  border-radius: 10px;
  text-align: center;
  font-size: 14px;
  font-weight: 500;

  background: ${({ success }) =>
    success ? "rgba(46, 204, 113, 0.1)" : "rgba(231, 76, 60, 0.1)"};

  color: ${({ success }) =>
    success ? "#2ecc71" : "#e74c3c"};

  border: 1px solid
    ${({ success }) =>
      success ? "rgba(46, 204, 113, 0.3)" : "rgba(231, 76, 60, 0.3)"};
`;