import styled from "styled-components";

export const FooterWrapper = styled.footer`
  background: #064473;
  color: #e6f2ff;
  padding: 30px 16px;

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
  gap: 18px;

  border-bottom: 1px solid rgba(255, 255, 255, 0.25);
  padding-bottom: 18px;
  margin-bottom: 14px;
`;

export const TitleSection = styled.div`
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.5px;

  @media (max-width: 1024px) {
      font-size:28px;
  }
`;

export const InfoRow = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;

  @media (max-width: 1024px) {
    flex-direction: column;
    justify-content: center;
  }
`;

export const ContactItem = styled.div`
  a {
    font-size: 16px;
    font-weight: 500;
    word-break: break-word;
  }

  @media (max-width: 1024px) {
    a{
      font-size:20px;
    }
  }

  @media (max-width: 480px) {
    a {
      font-size: 18px;
    }
  }
`;

export const SocialRow = styled.div`
  display: flex;
  gap: 14px;
`;

export const SocialLink = styled.a`
  font-size: 15px;
  font-weight: 600;
  padding: 6px 10px;
  border-radius: 6px;

  transition: background 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
  }
`;

export const BottomBar = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  justify-content: space-between;
  
    @media (max-width: 1024px) {
    flex-direction: column;
    justify-content: center;
  }
`;

export const IMG = styled.img`
  width: 90px;

  @media (max-width: 1024px) {
    width: 200px;
    text-align: center;
  }
`;

export const Rights = styled.p`
  margin: 0;
  font-size: 14px;
  text-align: center;

  @media (max-width: 1024px) {
      font-size:20px;
  }
  @media (max-width: 480px) {
    font-size: 18px;
  }
`;

export const NavLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;

  a {
    font-size: 14px;
    font-weight: 500;
  }
`;

