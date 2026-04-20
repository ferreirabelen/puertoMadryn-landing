import React from "react";
import {
  Section,
  Container,
  Title,
  Description,
  Cards,
  Card,
  Audience,
} from "../Styles/EventInfo";

const EventInfo = () => {
  return (
    <Section id="evento">
      <Container>
        <Title>Sobre el evento</Title>

        <Description>
          El 4° Congreso Inmobiliario de FIRA reúne a los principales actores
          del sector a nivel nacional. Un espacio estratégico donde se generan
          alianzas, se comparten conocimientos y se proyecta el futuro del
          mercado inmobiliario argentino.
        </Description>

        <Cards>
          <Card>🎤 Conferencias de expertos</Card>
          <Card>🤝 Networking profesional</Card>
          <Card>📊 Paneles estratégicos</Card>
          <Card>🏢 Exposición comercial</Card>
        </Cards>

        <Audience>
          Dirigido a corredores inmobiliarios, desarrolladores, inversores,
          empresas tecnológicas y profesionales vinculados al desarrollo urbano.
        </Audience>
      </Container>
    </Section>
  );
};

export default EventInfo;