import styled from "styled-components";

export const Section = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  height: 200px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    height: auto;
  }
`;

/* IZQUIERDA */
export const Left = styled.div`
  background: #f5f9fc;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 20px 30px;

`;

/* DERECHA */
export const Right = styled.div`
  height: 100%;
  overflow: hidden;
`;


export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const Text = styled.p`
  font-size: 18px;
  margin-bottom: 12px;
  line-height: 1.4;
`;

export const Button = styled.button`
  background: #3f779d;
  border: none;
  padding: 10px 18px;
  color: white;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  border-radius: 8px;
  width: 200px;

  transition: all 0.25s ease;

  &:hover {
    background: #064473;
    transform: translateY(-2px);
  }

  @media (max-width: 768px) {
    width: 150px;
    font-size:10px;
  }
`;