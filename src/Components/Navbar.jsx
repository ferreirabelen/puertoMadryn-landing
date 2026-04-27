import { useState } from "react";
import {Header, Logo, Hamburger, Menu, LI, CloseBtn} from "../Styles/Navbar";
import { HashLink } from "react-router-hash-link";
import favicon from "../img/favicon.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollWithOffset = (el) => {
    const yCoordinate = el.getBoundingClientRect().top + window.pageYOffset;
    const header = document.querySelector("header");
    const yOffset = header ? -header.offsetHeight - 8 : -80;

    window.scrollTo({ top: yCoordinate + yOffset, behavior: "smooth" });
  };

  return (
    <Header>
      <Logo onClick={() => (window.location.href = "/")}>
        <img src={favicon} alt="logo" />
      </Logo>

      <Hamburger onClick={() => setMenuOpen(true)}>☰</Hamburger>

      <Menu open={menuOpen}>
        <CloseBtn onClick={() => setMenuOpen(false)}>✕</CloseBtn>

        <ul>

          <LI>
            <HashLink to="#hero" scroll={scrollWithOffset} onClick={() => setMenuOpen(false)}>
              INICIO
            </HashLink>
          </LI>

           <LI>
            <HashLink to="#entradas" scroll={scrollWithOffset} onClick={() => setMenuOpen(false)}>
              ACREDITACIONES
            </HashLink>
          </LI>
          
          <LI>
            <HashLink to="#evento" scroll={scrollWithOffset} onClick={() => setMenuOpen(false)}>
              EVENTO
            </HashLink>
          </LI>


          <LI>
            <HashLink to="#oradores" scroll={scrollWithOffset} onClick={() => setMenuOpen(false)}>
              ORADORES
            </HashLink>
          </LI>

          <LI>
            <HashLink to="#footer" scroll={scrollWithOffset} onClick={() => setMenuOpen(false)}>
              CONTACTO
            </HashLink>
          </LI>
        </ul>
      </Menu>
    </Header>
  );
}

export default Navbar;