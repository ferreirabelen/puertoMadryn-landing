import { Section, Left, Right, Text, Button, Image } from "../Styles/CTA";
import ctaImg from "../img/aerea.jpeg";

const CTA = () => {
  return (
    <Section>
      <Left>
        <Text>
          Leé más artículos y novedades en el sitio oficial del COCICH
        </Text>

        <Button
          onClick={() =>
            window.open("https://cocich.com.ar", "_blank")
          }
        >
          VER ARTÍCULOS
        </Button>
      </Left>

      <Right>
        <Image src={ctaImg} alt="COCICH" />
      </Right>
    </Section>
  );
};

export default CTA;