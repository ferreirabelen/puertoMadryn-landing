import { Section, Container, Text, Button } from "../Styles/CTA";

const CTA = () => {
  return (
    <Section>
      <Container>
        <Text>
          Leé más artículos y novedades en el sitio oficial del COCICH
        </Text>

        <Button
          onClick={() =>
            window.open("https://cocich.com.ar", "_blank")}>
          VER ARTÍCULOS
        </Button>
      </Container>
    </Section>
  );
};

export default CTA;