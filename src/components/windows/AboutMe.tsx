import { useState } from 'react';
import { GroupBox, Anchor, Button } from 'react95';
import styled from 'styled-components';
import headshotImage from '../../assets/pixel_art_large.png';
import githubIcon from '../../assets/icons/icons8-github-64.png';
import linkedinIcon from '../../assets/icons/linkedin_pixel_logo_icon_181925.png';

const StyledGroupBox = styled(GroupBox)`
  & > legend {
    font-size: 16px;
  }
  margin-bottom: 50px;
  clear: both;
`;

export const READABLE_FONT_KEY = 'aboutMe.readableFont';

const READABLE_FONT_STACK =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

function loadReadablePreference(): boolean {
  try {
    return window.localStorage.getItem(READABLE_FONT_KEY) === 'true';
  } catch {
    return false;
  }
}

const Toolbar = styled.div`
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  justify-content: flex-end;
  padding: 4px 6px;
  background: #c0c0c0;
  border-bottom: 1px solid #808080;
  box-shadow: 0 1px 0 #ffffff;
`;

const FontToggle = styled(Button)`
  font-size: 12px;
  padding: 0 10px;
  height: 26px;
`;

const Container = styled.div<{ $readable: boolean }>`
  padding: 12px;
  font-size: 15px;
  container-type: inline-size;
  /* Keep lines a comfortable length when the window is very wide. */
  max-width: 760px;
  margin: 0 auto;

  ${({ $readable }) =>
    $readable &&
    `
    &, & p, & li, & a {
      font-family: ${READABLE_FONT_STACK};
    }
    & p, & li {
      font-size: 16px;
      line-height: 1.6;
    }
  `}
`;

const Section = styled.div`
  margin-bottom: 50px;
  line-height: 1.5;
`;

const HeaderSection = styled.div`
  margin-bottom: 16px;
`;

const HeaderText = styled.div``;

const Headshot = styled.img`
  /* Text wraps around the photo, so there is no empty column beside or below it. */
  float: left;
  margin: 0 16px 8px 0;
  /* Scales with the window: about a third of the text width, between 140px and 260px. */
  width: clamp(140px, 36%, 260px);
  height: auto;
  aspect-ratio: 1;
  border: 2px inset #dfdfdf;
  image-rendering: pixelated;

  /* Narrow window: photo on its own row, centered above the text. */
  @container (max-width: 440px) {
    float: none;
    display: block;
    width: min(240px, 70%);
    margin: 0 auto 12px;
  }
`;

const LinkIcon = styled.img`
  width: 16px;
  height: 16px;
  image-rendering: pixelated;
`;

const Paragraph = styled.p`
  margin: 0 0 10px 0;
  line-height: 1.5;
  font-size: 15px;

  &:last-child {
    margin-bottom: 0;
  }
`;

const LinkList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 8px 0 0 0;
`;

const LinkItem = styled.li`
  margin: 4px 0;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
`;

export function AboutMe() {
  const [readable, setReadable] = useState(loadReadablePreference);

  const toggleReadable = () => {
    const next = !readable;
    setReadable(next);
    try {
      window.localStorage.setItem(READABLE_FONT_KEY, String(next));
    } catch {
      // Ignore storage failures (e.g. private mode); the toggle still works.
    }
  };

  return (
    <>
      <Toolbar>
        <FontToggle
          active={readable}
          onClick={toggleReadable}
          title={
            readable
              ? 'Squint like it\'s 1995 again'
              : 'For eyes that have seen too many CRT monitors'
          }
        >
          {readable ? 'Back to the 90s' : 'Make Easier to Read'}
        </FontToggle>
      </Toolbar>
      <Container $readable={readable}>
        <HeaderSection>
          <Headshot src={headshotImage.src} alt="Ryan Quellhorst" />
          <HeaderText>
            <Paragraph>
              I&apos;m a Quality Assurance Specialist with over a decade of experience building reliable software systems across retail, utilities, government, and healthcare.
            </Paragraph>
            <Paragraph>
              Currently, I&apos;m at The Helper Bees, an insurtech company transforming how older adults age in place by building technology that helps people stay in the homes they love while receiving the care they deserve.
            </Paragraph>
          </HeaderText>
        </HeaderSection>
        <Section>
          <Paragraph>
            My career has taken me from mechanical engineering to leading QA efforts in a software startup that resulted in a $90M acquisition, where I helped scale an AI-powered platform that matched cancer patients with clinical trials.
          </Paragraph>
          <Paragraph>
            Along the way, I&apos;ve built automation frameworks, navigated complex regulatory environments (HIPAA, 21 CFR Part 11, SOC 2), and worn many hats—from requirements gathering and business analysis to stepping in for PM and UI/UX roles when needed.
          </Paragraph>
        </Section>

        <StyledGroupBox label="Beyond the Day Job">
          <Paragraph>
            I&apos;m passionate about building community. As Vice President of COSQAM (Central Ohio Software Quality Assurance &amp; Management), I lead our annual QA or the Highway conference and host quarterly educational events for QA professionals across Central Ohio. 
          </Paragraph>
          <Paragraph>
            I also serve on the board of Together With Grace, a nonprofit supporting Gabonese women through sewing training and self-sufficiency programs.
          </Paragraph>
          <Paragraph>
            When I&apos;m not at my desk, you&apos;ll find me with tools in hand. I&apos;m a hands-on creator who loves remodeling my home, woodworking, and fixing just about anything. I also enjoy digital art, exploring the outdoors, and traveling—all of which I do with my wife and two kids.
          </Paragraph>
        </StyledGroupBox>

        <StyledGroupBox label="What Drives Me">
          <Paragraph>
            I believe great software comes from understanding both the technical details and the human needs behind them. Whether it&apos;s automating test suites, guiding teams through compliance audits, or designing intuitive user experiences, I thrive on solving problems that make technology more accessible, reliable, and meaningful.
          </Paragraph>
          <Paragraph>
            If you&apos;re working on something that helps people live better lives, I&apos;d love to connect.
          </Paragraph>
        </StyledGroupBox>

        <StyledGroupBox label="Links">
          <LinkList>
            <LinkItem>
              <LinkIcon src={githubIcon.src} alt="" />
              <Anchor href="https://github.com/rquellh" target="_blank" rel="noopener noreferrer">
                GitHub
              </Anchor>
            </LinkItem>
            <LinkItem>
              <LinkIcon src={linkedinIcon.src} alt="" />
              <Anchor href="https://www.linkedin.com/in/ryanquellhorst" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </Anchor>
            </LinkItem>
          </LinkList>
        </StyledGroupBox>
      </Container>
    </>
  );
}
