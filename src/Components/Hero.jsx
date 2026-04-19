import { motion } from "framer-motion";
import {
  Container,
  Content,
  Title,
  Subtitle,
  InfoRow,
  InfoItem,
  Button,
  Logo
} from "../Styles/Hero";

import logo from "../img/logo.png";

const Hero = () => {
  return (
    <Container id="hero">
      <Content as={motion.div}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Logo
          as={motion.img}
          src={logo}
          alt="logo evento"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        />

        <Title
          as={motion.h1}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          4° Congreso <br />
           Inmobiliario
        </Title>

        <Subtitle
          as={motion.h2}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          FIRA · PUERTO MADRYN, CHUBUT
        </Subtitle>

        <InfoRow
          as={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <InfoItem>24 y 25 DE SEPTIEMBRE</InfoItem>
          <InfoItem>HOTEL RAYENTRAY</InfoItem>
        </InfoRow>

        <Button
          as={motion.button}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            const el = document.getElementById("inscripcion");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
        >
          INSCRIBIRME
        </Button>
      </Content>
    </Container>
  );
};

export default Hero;