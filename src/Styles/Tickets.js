import styled from "styled-components";

export const Section = styled.section`
  padding: 70px 16px;
  background: #f5f9fc;
`;

export const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
`;

export const Title = styled.h2`
  display: block;
  width: max-content;
  margin: 0 auto 8px;
  font-size: 32px;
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

export const Subtitle = styled.p`
  text-align: center;
  color: #41546b;
  max-width: 700px;
  margin: 0 auto 30px;
  font-size: 16px;
  line-height: 1.7;
`;

export const Content = styled.div`
  display: grid;
  gap: 40px;
`;

export const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;

  @media (max-width: 1024px) {
      display:flex;
      flex-direction: column;
      gap:20px;
  }

`;

export const Card = styled.div`
  background: white;
  padding: 18px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 10px 28px rgba(24, 75, 135, 0.06);
  border: 1px solid rgba(63, 119, 157, 0.10);

  @media (max-width: 1024px) {
      padding: 22px;
    }

  h3 {
    color: #064473;
    margin-bottom: 8px;
    font-size: 18px;
    @media (max-width: 1024px) {
      font-size:30px;
    }
  }

  p {
    color: #5f6e85;
    margin-bottom: 16px;
    line-height: 1.6;
    font-size: 14px;
    @media (max-width: 1024px) {
      font-size:20px;
    }
  }

  button {
    width: 100%;
    @media (max-width: 1024px) {
      width: 40%;
      margin-bottom:10px;
      font-size:18px;
    }
  }
`;

export const Button = styled.button`
  background: #3F779D;
  border: none;
  padding: 10px 20px;
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.3s ease;

  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);

  &:hover {
    background: #064473;
    transform: translateY(-2px);
  }

  &:active {
    transform: scale(0.97);
  }

  
`;

export const Form = styled.form`
  background: white;
  padding: 24px;
  border-radius: 14px;
  box-shadow: 0 10px 28px rgba(24, 75, 135, 0.06);
  border: 1px solid rgba(63, 119, 157, 0.10);
`;

export const FormHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 30px;

  h3 {
    margin: 0 0 8px;
    color: #064473;
    font-size: 22px;
  }

  p {
    margin: 0;
    color: #56657a;
    line-height: 1.7;
    max-width: 680px;
  }
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  margin-bottom: 12px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

export const FormGroup = styled.div`
  margin-bottom: 24px;
`;

export const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-size: 13px;
  color: #5f6e85;
  font-weight: 600;
`;

export const Input = styled.input`
  width: 90%;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #d4dceb;
  background: #fafbff;
  color: #25303b;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: #3f779d;
    box-shadow: 0 0 0 4px rgba(63, 119, 157, 0.12);
  }

  &[type="file"] {
    padding: 10px 12px;
  }
`;

export const Select = styled.select`
  width: 100%;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #d4dceb;
  background: #fafbff;
  color: #25303b;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: #3f779d;
    box-shadow: 0 0 0 4px rgba(63, 119, 157, 0.12);
  }
`;

export const SubmitWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;

  @media (max-width: 500px) {
    justify-content: center;
  }
`;