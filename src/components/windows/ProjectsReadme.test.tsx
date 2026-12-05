import { renderWithTheme, screen } from '../../test/test-utils';
import { ProjectsReadme, README_FILE_NAME } from './ProjectsReadme';

describe('ProjectsReadme', () => {
  it('explains the projects are outside of work', () => {
    renderWithTheme(<ProjectsReadme />);
    expect(screen.getByRole('document', { name: README_FILE_NAME })).toHaveTextContent(
      /outside of my day job/i
    );
  });
});
