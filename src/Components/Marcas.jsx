import React from "react";
import {Section, Container, Title, LogosRow, LogoImg} from "../Styles/Marcas";
import logo2 from "../img/logo2.png";
import logo3 from "../img/logo3.png";
import logo4 from "../img/logo4.png";
import logo5 from "../img/fira-logo.png";

function Marcas() {
    return (
        <Section>
            <Container>
                <Title>ACOMPAÑAN</Title>

                <LogosRow>
                    <LogoImg src={logo2} alt="camara inmobiliaria Puerto Madryn" />
                    <LogoImg src={logo3} alt="CAME" />
                    <LogoImg src={logo4} alt="CILA" />
                    <LogoImg src={logo5} alt="FIRA" />
                </LogosRow>
            </Container>
        </Section>
) }
export default Marcas;