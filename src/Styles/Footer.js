import styled from "styled-components";

export const FooterWrapper = styled.footer`
  background: #064473;
  color: #e6f2ff;
  padding: 48px 20px;

  a {
    color: inherit;
    text-decoration: none;
    position: relative;
    transition: color 0.25s ease;
  }

  a::after {
    content: "";
    position: absolute;
    width: 0%;
    height: 2px;
    left: 0;
    bottom: -4px;
    background: rgba(230,242,255,0.95);
    transition: width 0.28s ease;
  }

  a:hover::after {
    width: 100%;
  }
`;

export const TopSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);
  padding-bottom: 20px;
  margin-bottom: 10px;
  gap: 20px;

   @media (max-width: 768px) {
    flex-direction: column;
    gap: 15px;
    align-items: center;
    text-align: center;
  }
`;


export const TitleSection = styled.div`
  text-align: center;
  font-size: 18px;
  max-width: 600px;

  @media (max-width: 480px) {
    font-size: 16px;
  }
`;


export const InfoRow = styled.div`
  display: flex;
  gap: 20px;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

export const ContactItem = styled.div`
  a {
    color: white;
    font-size: 16px;
    transition: transform 0.3s ease, color 0.3s ease;

    &:hover {
      transform: scale(1.06);
      color: #d8ffd0;
    }
  }
  p {
    margin: 6px 0 0 0;
    font-size: 13px;
    color: rgba(230,242,255,0.85);
    font-weight: 500;
  }
`;

export const SocialRow = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
`;

export const SocialLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 10px;
  background: rgba(255,255,255,0.04);
  color: #e6f2ff;
  text-decoration: none;
  font-weight: 600;
  transition: transform 0.18s ease, background 0.18s ease;

  &:hover {
    transform: translateY(-4px);
    background: rgba(255,255,255,0.06);
  }

  &::after {
    display: none;
  }
`;

/* Newsletter removed per user request */


export const BottomBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 10px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 10px;
  }
`;

export const IMG = styled.img`
  width: 80px;
`;

export const Rights = styled.p`
  margin: 0;
  font-size: 18px;
  text-align: right;

  @media (max-width: 768px) {
    text-align: center;
  }

  @media (max-width: 480px) {
    font-size: 16px;
  }
`;

export const NavLinks = styled.div`
  display: flex;
  gap: 18px;
  align-items: center;

  a { color: rgba(230,242,255,0.9); text-decoration: none; font-weight: 600; }

  @media (max-width: 480px) { flex-wrap: wrap; justify-content: center; }
`;