import { Section, Content, Text, Button } from "../Styles/CTA";

const CTA = () => {
  return (
    <Section>
      <Content>
        <Text>
          Leé más artículos y novedades en el sitio oficial del COCICH
        </Text>

        <Button
          onClick={() =>
            window.open("https://cocich.com.ar/category/congreso-fira-2016/", "_blank")
          }
        >
          VER ARTÍCULOS
        </Button>
      </Content>
    </Section>
  );
};

export default CTA;