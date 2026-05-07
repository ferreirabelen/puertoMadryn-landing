import { motion } from "framer-motion";

import { Section, Container, Title, Subtitle, Cards, Card, Button} from "../Styles/Tickets";

const Tickets = () => {
  const handleInscripcion = () => {
    window.open(
      "https://intercongress.ar/Inscripciones_Web/2026/fira/",
      "_blank"
    );
  };

  return (
    <Section id="entradas">
      <Container>
        <Title id="inscripcion">Acreditaciones</Title>

        <Subtitle>
          Completá tu inscripción y asegurá tu lugar en el evento.
        </Subtitle>

        <Cards>

          <Card
            as={motion.div}
            whileHover={{
              scale: 1.04,
              y: -6,
            }}
            transition={{ duration: 0.25 }}
          >
            <h3>Público general</h3>
            <p>Acceso completo al evento.</p>
          </Card>

          <Card
            as={motion.div}
            whileHover={{
              scale: 1.04,
              y: -6,
            }}
            transition={{ duration: 0.25 }}
          >
            <h3>Estudiantes</h3>
            <p>Tarifa con descuento.</p>
          </Card>

          <Card
            as={motion.div}
            whileHover={{
              scale: 1.04,
              y: -6,
            }}
            transition={{ duration: 0.25 }}
          >
            <h3>Matriculados</h3>
            <p>Beneficio especial.</p>
          </Card>

          <Card
            as={motion.div}
            whileHover={{
              scale: 1.04,
              y: -6,
            }}
            transition={{ duration: 0.25 }}
          >
            <h3>Directores FIRA</h3>
            <p>Acceso sin costo.</p>
          </Card>

        </Cards>

        <Button onClick={handleInscripcion}>
          INSCRIBIRSE
        </Button>

      </Container>
    </Section>
  );
};

export default Tickets;