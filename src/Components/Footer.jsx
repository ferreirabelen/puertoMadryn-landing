import {
  FooterWrapper,
  TopSection,
  TitleSection,
  InfoRow,
  ContactItem,
  BottomBar,
  IMG,
  Rights
} from "../Styles/Footer";

import { FaPhone, FaEnvelope, FaInstagram } from "react-icons/fa";
import logo from "../img/cocichgris.png";

function Footer() {
  return (
    <FooterWrapper id="footer">
      <TopSection>
        <TitleSection>CONTACTANOS</TitleSection>

        <InfoRow>
          <ContactItem>
            <FaPhone />
            <a href="tel:+542805052239">(280) 505-2239</a>
          </ContactItem>

          <ContactItem>
            <FaEnvelope />
            <a href="mailto:corredoresinmobiliarioschubut@gmail.com">
              corredoresinmobiliarioschubut@gmail.com
            </a>
          </ContactItem>

          <ContactItem>
            <FaInstagram />
            <a
              href="https://www.instagram.com/colegioinmobiliario.ch"
              target="_blank"
              rel="noopener noreferrer"
            >
              @colegioinmobiliario.ch
            </a>
          </ContactItem>
        </InfoRow>
      </TopSection>

      <BottomBar>
        <IMG src={logo} alt="favicon" />
        <Rights>© 2026 — Todos los derechos reservados</Rights>
      </BottomBar>
    </FooterWrapper>
  );
}

export default Footer;