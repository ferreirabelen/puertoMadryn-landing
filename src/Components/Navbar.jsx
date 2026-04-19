import { useState } from "react";
import { Header, Logo, Hamburger, Menu, LI } from "../Styles/Navbar";
import { HashLink } from "react-router-hash-link";
import favicon from "../img/favicon.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Header>
      <Logo>
        <img src={favicon} alt="logo" className="logo-desktop" />
        <img src={favicon} alt="logo" className="logo-mobile" />
      </Logo>

      <Hamburger onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "✕" : "☰"}
      </Hamburger>

      <Menu open={menuOpen}>
        <ul>
          <LI>
            <HashLink smooth to="#hero" onClick={() => setMenuOpen(false)}>
              INICIO
            </HashLink>
          </LI>

          <LI>
            <HashLink smooth to="#evento" onClick={() => setMenuOpen(false)}>
              EVENTO
            </HashLink>
          </LI>

          <LI>
            <HashLink smooth to="#entradas" onClick={() => setMenuOpen(false)}>
              ENTRADAS
            </HashLink>
          </LI>

          <LI>
            <HashLink smooth to="#footer" onClick={() => setMenuOpen(false)}>
              CONTACTO
            </HashLink>
          </LI>
        </ul>
      </Menu>
    </Header>
  );
}

export default Navbar;