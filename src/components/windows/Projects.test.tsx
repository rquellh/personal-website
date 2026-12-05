import { renderWithProviders, screen, userEvent } from '../../test/test-utils';
import { Projects, openProject } from './Projects';
import { projects } from './projectsData';
import { README_FILE_NAME } from './ProjectsReadme';
import { useWindowManager } from '../Desktop/WindowManager';

function OpenWindows() {
  const { windows } = useWindowManager();
  return <div data-testid="open-windows">{windows.map((w) => w.id).join(',')}</div>;
}

describe('Projects', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders every project as an application icon', () => {
    renderWithProviders(<Projects />);
    for (const project of projects) {
      expect(screen.getByRole('button', { name: project.name })).toBeInTheDocument();
    }
  });

  it('shows address bar with path', () => {
    renderWithProviders(<Projects />);
    expect(screen.getByText(/C:\\Projects/)).toBeInTheDocument();
  });

  it('shows object count in status bar', () => {
    renderWithProviders(<Projects />);
    expect(screen.getByText(`${projects.length + 1} object(s)`)).toBeInTheDocument();
  });

  it('double-clicking a project with a url opens it in a new tab', async () => {
    const open = vi.spyOn(window, 'open').mockImplementation(() => null);
    const original = projects[0].url;
    projects[0].url = 'https://example.com';
    try {
      const user = userEvent.setup();
      renderWithProviders(<Projects />);
      await user.dblClick(screen.getByRole('button', { name: projects[0].name }));
      expect(open).toHaveBeenCalledWith('https://example.com', '_blank', 'noopener,noreferrer');
    } finally {
      projects[0].url = original;
    }
  });

  it('does nothing for a project without a url', () => {
    const open = vi.spyOn(window, 'open').mockImplementation(() => null);
    openProject({ id: 'x', name: 'X', icon: '' });
    expect(open).not.toHaveBeenCalled();
  });

  it('double-clicking the Read Me opens it in a Notepad window', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <>
        <Projects />
        <OpenWindows />
      </>
    );
    await user.dblClick(screen.getByRole('button', { name: README_FILE_NAME }));
    expect(screen.getByTestId('open-windows')).toHaveTextContent('projects-readme');
  });
});
