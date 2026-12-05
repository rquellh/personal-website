import styled from 'styled-components';

export const README_FILE_NAME = 'Read Me.txt';

// Edit this text to change what the Read Me file says.
export const README_TEXT = `Hi there!

These are projects I've worked on outside of my day job: things I've built for my community, for causes I care about, and just for fun.

Double-click any program in this folder to open it in a new tab.`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #c0c0c0;
  font-family: 'ms_sans_serif', sans-serif;
`;

const MenuBar = styled.div`
  display: flex;
  background: #c0c0c0;
  padding: 2px;
  gap: 2px;
`;

const MenuButton = styled.button`
  background: #c0c0c0;
  border: 1px solid transparent;
  padding: 3px 6px;
  font-family: 'ms_sans_serif', sans-serif;
  font-size: 11px;
  cursor: pointer;

  &:hover {
    border-color: #ffffff #000000 #000000 #ffffff;
  }
`;

const TextArea = styled.div`
  flex: 1;
  margin: 0 2px 2px;
  padding: 6px 8px;
  background: #fff;
  border: 2px inset;
  border-color: #808080 #ffffff #ffffff #808080;
  overflow: auto;
  white-space: pre-wrap;
  font-size: 15px;
  line-height: 1.5;
  color: #000;
  cursor: text;
`;

export function ProjectsReadme() {
  return (
    <Container>
      <MenuBar>
        <MenuButton>File</MenuButton>
        <MenuButton>Edit</MenuButton>
        <MenuButton>Search</MenuButton>
        <MenuButton>Help</MenuButton>
      </MenuBar>
      <TextArea role="document" aria-label={README_FILE_NAME}>
        {README_TEXT}
      </TextArea>
    </Container>
  );
}
