import styled from "styled-components";

export const Header = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 10px 16px;
  box-sizing: border-box;

  background: rgba(6, 68, 115, 0.8);
  backdrop-filter: blur(10px);

  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
`;

export const Logo = styled.div`
  cursor: pointer;

  img {
    width: 50px;
  }
`;

export const Hamburger = styled.button`
  display: none;
  font-size: 28px;
  background: none;
  border: none;
  color: white;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

export const Menu = styled.nav`
  ul {
    display: flex;
    list-style: none;
    gap: 20px;
    margin: 0;
    padding: 0;
  }

  @media (max-width: 768px) {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;

    background: rgba(6, 68, 115, 0.95);
    backdrop-filter: blur(12px);

    display: flex;
    align-items: center;
    justify-content: center;

    opacity: ${({ open }) => (open ? "1" : "0")};
    transform: ${({ open }) =>
      open ? "translateY(0)" : "translateY(-20px)"};

    pointer-events: ${({ open }) => (open ? "auto" : "none")};

    transition: opacity 0.3s ease, transform 0.3s ease;

    ul {
      flex-direction: column;
      gap: 30px;
      text-align: center;
    }
  }
`;

export const CloseBtn = styled.button`
  display: none;

  @media (max-width: 768px) {
    display: block;
    position: absolute;
    top: 20px;
    right: 20px;

    background: none;
    border: none;
    color: white;
    font-size: 32px;
    cursor: pointer;
    
  }
`;

export const LI = styled.li`
  a {
    color: white;
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;

    transition: all 0.3s ease;

    &:hover {
      color: #cfe6f6;
    }

    @media (max-width: 768px) {
      font-size: 20px;
      font-weight: 600;

    }
  }
`;