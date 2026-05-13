import React from "react";
import { HashLink } from "react-router-hash-link";
import { Section, Container, Title, Description, Cards, Card, Audience } from "../Styles/EventInfo";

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
          <Card
            as={HashLink}
            to="#oradores"
            scroll={(el) => {
              const yCoordinate = el.getBoundingClientRect().top + window.pageYOffset;
              const header = document.querySelector("header");
              const yOffset = header ? -header.offsetHeight - 8 : -80;
              window.scrollTo({ top: yCoordinate + yOffset, behavior: "smooth" });
            }}
            aria-label="Conferencias de expertos - ir a oradores"
          >
            🎤 Conferencias de expertos
          </Card>

          <Card
            href="https://intercongress.ar/Inscripciones_Web/2026/fira/"
            target="_blank"
            rel="noopener noreferrer"
          >
            🤝 Networking profesional
          </Card>

          <Card
            href="../public/paneles-estrategicos.pdf"
            download
            aria-label="Paneles estratégicos - descargar PDF"
          >
            📊 Paneles estratégicos
          </Card>

          <Card
            href="../public/exposicion-comercial.pdf"
            download
            aria-label="Exposición comercial - descargar PDF"
          >
            🏢 Exposición comercial
          </Card>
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