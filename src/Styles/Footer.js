
import styled from "styled-components";

export const FooterWrapper = styled.footer`
  background: #064473;
  color: #e6f2ff;
  padding: 40px 16px 28px;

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
  text-align: center;

  gap: 20px;
  padding-bottom: 20px;
  margin-bottom: 12px;

  border-bottom: 1px solid rgba(255, 255, 255, 0.25);
`;

export const TitleSection = styled.div`
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 1px;
`;

export const InfoRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: center;

  /* Tablet */
  @media (min-width: 600px) {
    flex-direction: row;
    justify-content: center;
    gap: 40px;
  }
`;

export const ContactItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  a {
    font-size: 15px;
    font-weight: 600;
    color: white;
    transition: transform 0.25s ease, color 0.25s ease;

    &:hover {
      transform: scale(1.05);
      color: #d8ffd0;
    }
  }

  p {
    margin: 6px 0 0 0;
    font-size: 13px;
    color: rgba(230,242,255,0.8);
  }
`;

export const SocialRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
`;

export const SocialLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 8px 14px;
  border-radius: 8px;
  background: rgba(255,255,255,0.06);
  font-weight: 600;
  font-size: 14px;

  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-3px);
    background: rgba(255,255,255,0.12);
  }

  &::after {
    display: none;
  }
`;

export const BottomBar = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;

  /* Desktop */
  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
  }
`;

export const IMG = styled.img`
  width: 110px;

  @media (min-width: 768px) {
    width: 120px;
  }
`;

export const Rights = styled.p`
  margin: 0;
  font-size: 13px;
  text-align: center;
  color: rgba(230,242,255,0.85);

  @media (min-width: 768px) {
    text-align: right;
    font-size: 14px;
  }
`;

export const NavLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;

  a {
    color: rgba(230,242,255,0.9);
    font-weight: 600;
    font-size: 14px;
  }
`;

