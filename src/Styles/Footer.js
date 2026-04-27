import styled from "styled-components";

export const FooterWrapper = styled.footer`
  background: #064473;
  color: #e6f2ff;
  padding: 40px 16px;

  a {
    color: inherit;
    text-decoration: none;
  }
`;

export const TopSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 16px;

  border-bottom: 1px solid rgba(255, 255, 255, 0.25);
  padding-bottom: 20px;
  margin-bottom: 16px;
`;

export const TitleSection = styled.div`
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.5px;

  @media (min-width: 768px) {
    font-size: 22px;
  }
`;

export const InfoRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: center;
    gap: 30px;
  }
`;


export const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  svg {
    font-size: 16px;
  }

  a {
    font-size: 15px;
    font-weight: 500;
    word-break: break-word;
  }

  @media (min-width: 768px) {
    a {
      font-size: 16px;
    }
  }
`;

export const BottomBar = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
  }
`;

export const IMG = styled.img`
  width: 80px;

  @media (min-width: 768px) {
    width: 100px;
  }
`;

export const Rights = styled.p`
  margin: 0;
  font-size: 13px;
  text-align: center;

  @media (min-width: 768px) {
    font-size: 14px;
  }
`;