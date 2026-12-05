import { renderWithTheme, screen, userEvent } from '../../test/test-utils';
import { AboutMe, READABLE_FONT_KEY } from './AboutMe';

describe('AboutMe', () => {
  it('renders headshot image', () => {
    renderWithTheme(<AboutMe />);
    expect(screen.getByAltText('Ryan Quellhorst')).toBeInTheDocument();
  });

  it('renders bio content', () => {
    renderWithTheme(<AboutMe />);
    expect(
      screen.getByText(/Quality Assurance Specialist/i)
    ).toBeInTheDocument();
  });

  it('renders section group boxes', () => {
    renderWithTheme(<AboutMe />);
    expect(screen.getByText('Beyond the Day Job')).toBeInTheDocument();
    expect(screen.getByText('What Drives Me')).toBeInTheDocument();
    expect(screen.getByText('Links')).toBeInTheDocument();
  });

  it('renders GitHub link', () => {
    renderWithTheme(<AboutMe />);
    const githubLink = screen.getByRole('link', { name: /github/i });
    expect(githubLink).toHaveAttribute('href', 'https://github.com/rquellh');
    expect(githubLink).toHaveAttribute('target', '_blank');
  });

  it('renders LinkedIn link', () => {
    renderWithTheme(<AboutMe />);
    const linkedinLink = screen.getByRole('link', { name: /linkedin/i });
    expect(linkedinLink).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/ryanquellhorst'
    );
  });
});

describe('AboutMe readable font toggle', () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => void store.set(key, value),
      removeItem: (key: string) => void store.delete(key),
      clear: () => store.clear(),
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('starts in the Windows 95 font', () => {
    renderWithTheme(<AboutMe />);
    expect(screen.getByRole('button', { name: /make easier to read/i })).toBeInTheDocument();
  });

  it('toggles the easy-read font and remembers the choice', async () => {
    const user = userEvent.setup();
    const { unmount } = renderWithTheme(<AboutMe />);
    await user.click(screen.getByRole('button', { name: /make easier to read/i }));
    expect(screen.getByRole('button', { name: /back to the 90s/i })).toBeInTheDocument();
    expect(window.localStorage.getItem(READABLE_FONT_KEY)).toBe('true');

    unmount();
    renderWithTheme(<AboutMe />);
    expect(screen.getByRole('button', { name: /back to the 90s/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /back to the 90s/i }));
    expect(screen.getByRole('button', { name: /make easier to read/i })).toBeInTheDocument();
    expect(window.localStorage.getItem(READABLE_FONT_KEY)).toBe('false');
  });
});
