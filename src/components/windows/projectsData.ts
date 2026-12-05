import newBremenIcon from '../../assets/icons/project_new_bremen.svg';
import moonIcon from '../../assets/icons/project_moon.svg';
import graceIcon from '../../assets/icons/project_together_with_grace.svg';
import dentalIcon from '../../assets/icons/project_cross_creeks_dental.svg';

export interface Project {
  id: string;
  /** Label under the icon, styled like a Win95 program name. */
  name: string;
  /** 32x32 pixel-art icon for the application. */
  icon: string;
  /** Opened in a new browser tab on double-click. Leave empty to disable. */
  url?: string;
}

export const projects: Project[] = [
  { id: 'mission-to-the-moon', name: 'Mission to the Moon', icon: moonIcon.src, url: 'https://moon.ryanquellhorst.com' },
  { id: 'new-bremen', name: 'New Bremen Project', icon: newBremenIcon.src, url: 'https://newbremen.ryanquellhorst.com' },
  { id: 'together-with-grace', name: 'Together With Grace', icon: graceIcon.src, url: 'https://togetherwithgrace.org' },
  { id: 'cross-creeks-dental', name: 'Cross Creeks Dental', icon: dentalIcon.src, url: 'https://crosscreeksdental.com' },
];
