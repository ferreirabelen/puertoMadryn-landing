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

  padding: 8px 16px;
  box-sizing: border-box;

  background: rgba(6, 68, 115, 0.7);
  backdrop-filter: blur(10px);

  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
`;

export const Logo = styled.div`
  display: flex;
  align-items: center;
  cursor: pointer;

  .logo-desktop {
    display: block;
    width: 56px;
  }

  .logo-mobile {
    display: none;
    width: 40px;
  }

  @media (max-width: 480px) {
    .logo-desktop {
      display: none;
    }

    .logo-mobile {
      display: block;
    }
  }
`;

export const Hamburger = styled.button`
  display: none;
  font-size: 2rem;
  background: none;
  border: none;
  color: white;
  cursor: pointer;

  @media (max-width: 1024px) {
    display: block;
    z-index: 1100;
  }
`;

export const Menu = styled.nav`
  display: flex;
  align-items: center;

  ul {
    display: flex;
    list-style: none;
    gap: 16px;
    padding: 0;
    margin: 0;
  }

  @media (max-width: 1024px) {
    display: ${({ open }) => (open ? "flex" : "none")};

    flex-direction: column;
    position: absolute;
    top: 70px;
    right: 20px;

    background: rgba(6, 68, 115, 0.95);
    backdrop-filter: blur(10px);

    width: 200px;
    padding: 0.5rem 0.75rem;
    border-radius: 12px;

    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);

      ul {
        flex-direction: column;
        gap: 10px;
        padding: 6px 0;
        width: 100%;
      }
  }
`;

export const LI = styled.li`
  a {
    color: white;
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.5px;

    position: relative;
    transition: all 0.3s ease;

    &:hover {
      color: #cfe6f6;
    }

    &::after {
      content: "";
      position: absolute;
      width: 0%;
      height: 2px;
      left: 0;
      bottom: -4px;
      background: white;
      transition: 0.3s;
    }

    &:hover::after {
      width: 100%;
    }

    @media (max-width: 1024px) {
    font-size:18px;
  }
  }
`;