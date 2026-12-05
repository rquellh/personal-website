import styled from 'styled-components';
import folderIcon from '../../assets/icons/directory_closed_cool-0.png';
import textFileIcon from '../../assets/icons/text_file.svg';
import { useWindowManager } from '../Desktop/WindowManager';
import { README_FILE_NAME } from './ProjectsReadme';
import { projects, type Project } from './projectsData';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #c0c0c0;
  font-family: 'ms_sans_serif', sans-serif;
  font-size: 11px;
`;

const MenuBar = styled.div`
  display: flex;
  background: #c0c0c0;
  padding: 2px;
  border-bottom: 1px solid #808080;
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
    border: 1px outset;
    border-color: #ffffff #000000 #000000 #ffffff;
  }
`;

const AddressBar = styled.div`
  display: flex;
  align-items: center;
  padding: 2px 4px;
  background: #c0c0c0;
  border-bottom: 1px solid #808080;
  gap: 4px;
`;

const AddressLabel = styled.span`
  font-size: 11px;
  white-space: nowrap;
`;

const AddressField = styled.div`
  flex: 1;
  background: #fff;
  border: 2px inset;
  border-color: #808080 #ffffff #ffffff #808080;
  padding: 1px 4px;
  font-size: 11px;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const AddressIcon = styled.img`
  width: 16px;
  height: 16px;
  image-rendering: pixelated;
`;

const IconView = styled.div`
  flex: 1;
  background: #fff;
  border: 2px inset;
  border-color: #808080 #ffffff #ffffff #808080;
  margin: 4px;
  overflow: auto;
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 8px;
  padding: 8px;
`;

const AppItem = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 88px;
  padding: 4px 2px;
  background: transparent;
  border: 1px solid transparent;
  cursor: pointer;
  font-family: 'ms_sans_serif', sans-serif;
  font-size: 11px;
  color: #000;

  &:disabled {
    cursor: default;
  }

  &:focus {
    outline: none;
  }

  &:focus span {
    background: #000080;
    color: #fff;
    outline: 1px dotted #000;
  }
`;

const AppIcon = styled.img`
  width: 32px;
  height: 32px;
  margin-bottom: 4px;
  image-rendering: pixelated;
`;

const AppLabel = styled.span`
  text-align: center;
  line-height: 1.2;
  padding: 0 2px;
  word-break: break-word;
`;

const StatusBar = styled.div`
  background: #c0c0c0;
  border-top: 1px solid #fff;
  padding: 2px 4px;
  font-size: 11px;
  display: flex;

  span {
    border: 1px solid;
    border-color: #808080 #dfdfdf #dfdfdf #808080;
    padding: 1px 4px;
    flex: 1;
  }
`;

export function openProject(project: Project) {
  if (!project.url) return;
  window.open(project.url, '_blank', 'noopener,noreferrer');
}

export function Projects() {
  const { openWindow } = useWindowManager();

  const openReadme = () => {
    openWindow({
      id: 'projects-readme',
      title: `${README_FILE_NAME} - Notepad`,
      icon: textFileIcon.src,
      position: { x: 220, y: 90 },
      size: { width: 420, height: 300 },
      minSize: { width: 280, height: 200 },
      isMinimized: false,
      isMaximized: false,
    });
  };

  return (
    <Container>
      <MenuBar>
        <MenuButton>File</MenuButton>
        <MenuButton>Edit</MenuButton>
        <MenuButton>View</MenuButton>
        <MenuButton>Help</MenuButton>
      </MenuBar>
      <AddressBar>
        <AddressLabel>Address</AddressLabel>
        <AddressField>
          <AddressIcon src={folderIcon.src} alt="" />
          C:\Projects\
        </AddressField>
      </AddressBar>
      <IconView>
        {projects.map((project) => (
          <AppItem
            key={project.id}
            type="button"
            title={project.url || 'Coming soon'}
            disabled={!project.url}
            onDoubleClick={() => openProject(project)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') openProject(project);
            }}
          >
            <AppIcon src={project.icon} alt="" />
            <AppLabel>{project.name}</AppLabel>
          </AppItem>
        ))}
        <AppItem
          type="button"
          title={README_FILE_NAME}
          onDoubleClick={openReadme}
          onKeyDown={(e) => {
            if (e.key === 'Enter') openReadme();
          }}
        >
          <AppIcon src={textFileIcon.src} alt="" />
          <AppLabel>{README_FILE_NAME}</AppLabel>
        </AppItem>
      </IconView>
      <StatusBar>
        <span>{`${projects.length + 1} object(s)`}</span>
      </StatusBar>
    </Container>
  );
}
