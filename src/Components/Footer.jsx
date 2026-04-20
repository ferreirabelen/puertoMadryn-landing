import {
  FooterWrapper,
  TopSection,
  TitleSection,
  InfoRow,
  ContactItem,
  SocialRow,
  SocialLink,
  BottomBar,
  IMG,
  Rights,
  NavLinks
} from "../Styles/Footer";

import logo from "../img/cocichgris.png";

function Footer() {
  return (
    <FooterWrapper id="footer">
      <TopSection>
        <TitleSection>CONTACTANOS</TitleSection>

        <InfoRow>
          <ContactItem>
            <a href="tel:+542805052239">(280) 505-2239</a>
          </ContactItem>

          <ContactItem>
            <a href="mailto:corredoresinmobiliarioschubut@gmail.com">✉ corredoresinmobiliarioschubut@gmail.com</a>
          </ContactItem>
        </InfoRow>

        <SocialRow>
          <SocialLink target="_blank" href="https://www.instagram.com/colegioinmobiliario.ch" aria-label="Instagram">Instagram</SocialLink>
        </SocialRow>
      </TopSection>

      <BottomBar>
        <IMG src={logo} alt="favicon" />

        <Rights>© 2026 — Todos los derechos reservados</Rights>
      </BottomBar>
    </FooterWrapper>
  );
}

export default Footer;