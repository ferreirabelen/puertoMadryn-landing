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
  gap: 10px;
  align-items: center;
  flex-direction: column;

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: center;
    gap: 20px;
  }
`;

export const ContactItem = styled.div`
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

export const SocialRow = styled.div`
  display: flex;
  gap: 12px;
`;

export const SocialLink = styled.a`
  font-size: 14px;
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
