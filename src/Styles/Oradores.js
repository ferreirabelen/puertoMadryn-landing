import styled from "styled-components";

export const Section = styled.section`
  padding: 60px 16px;
  background: #ffffff;
  
`;

export const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  text-align: center;

`;

export const Title = styled.h2`
  display: block;
  width: fit-content;
  margin: 0 auto 40px;
  font-size: 28px;
  color: #064473;

  &::after {
    content: "";
    display: block;
    width: 100%;
    height: 3px;
    background: #e6e9ec;
    margin-top: 8px;
    border-radius: 2px;
  }
`;

export const MainSpeakers = styled.div`
  display: flex;
  justify-content: center;
  gap: 40px;
  margin-bottom: 50px;
  flex-wrap: wrap;
`;

export const GridSpeakers = styled.div`
  display: grid;
  gap: 24px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const SpeakerCard = styled.div`
  text-align: center;
`;

export const SpeakerImg = styled.img`
  width: ${({ small }) => (small ? "110px" : "160px")};
  height: ${({ small }) => (small ? "110px" : "160px")};
  border-radius: 50%;
  object-fit: cover;

  margin-bottom: 12px;

  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
`;

export const Name = styled.h3`
  font-size: ${({ small }) => (small ? "14px" : "18px")};
  color: #064473;
  margin-bottom: 4px;
`;

export const Role = styled.p`
  font-size: ${({ small }) => (small ? "12px" : "14px")};
  color: #6b6b6b;
  margin-bottom: 6px;
`;

export const SocialLink = styled.a`
  font-size: 13px;
  color: #3f779d;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;