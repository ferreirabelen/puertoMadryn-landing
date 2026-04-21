import { Section, Container, Title, MainSpeakers, SpeakerCard, SpeakerImg, Name, Role, SocialLink, GridSpeakers
} from "../Styles/Oradores";
import { speakers } from "../data/Speakers";
import persona1 from "../img/DamianD.webp";
import persona2 from "../img/LilianaP.png";


const Oradores = () => {
  return (
    <Section id="oradores">
      <Container>
        <Title>Oradores</Title>

        <MainSpeakers>
          <SpeakerCard>
            <SpeakerImg src={persona1} />
            <Name>Damián Di Pace</Name>
            <Role>Crédito hipotecario y nuevo ciclo inmobiliario en Argentina.</Role>
            <SocialLink target="_black" href="https://www.instagram.com/damiandipace">@Instagram</SocialLink>
          </SpeakerCard>

          <SpeakerCard>
            <SpeakerImg src={persona2} />
            <Name>Liliana Parodi</Name>
            <Role>Economía silver y nuevas formas de habitar.</Role>
            <SocialLink target="_black" href="https://www.instagram.com/liliparodiok/">@Instagram</SocialLink>
          </SpeakerCard>
        </MainSpeakers>

        <GridSpeakers>
            {speakers.map((speaker, i) => (
                <SpeakerCard key={i} small>
                <SpeakerImg src={speaker.image} small />

                <Name small>{speaker.name}</Name>
                <Role small>{speaker.role}</Role>

                {speaker.social && (
                    <SocialLink
                    href={`${speaker.link}`}
                    target="_blank"
                    >
                    @{speaker.social}
                    </SocialLink>
                )}
                </SpeakerCard>
            ))}
            </GridSpeakers>
      </Container>
    </Section>
  );
};

export default Oradores;