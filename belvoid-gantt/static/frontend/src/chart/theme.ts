export interface ChartTheme {
  surface: string;
  sunken: string;
  border: string;
  text: string;
  textSubtle: string;
  inverse: string;
  primary: string;
  primaryDark: string;
  critical: string;
  criticalDark: string;
  done: string;
  doneDark: string;
  summary: string;
  baseline: string;
  link: string;
  weekend: string;
  selected: string;
  staged: string;
  /** Fixed order, checked for colour blindness. No red: that means critical. */
  categories: readonly string[];
}

/** The spec's palette. Exports always use it, so that a printout is never dark. */
export const LIGHT_THEME: ChartTheme = {
  surface: '#FFFFFF',
  sunken: '#F7F8F9',
  border: '#DFE1E6',
  text: '#172B4D',
  textSubtle: '#44546F',
  inverse: '#FFFFFF',
  primary: '#0C66E4',
  primaryDark: '#09326C',
  critical: '#E34935',
  criticalDark: '#AE2A19',
  done: '#1F845A',
  doneDark: '#164B35',
  summary: '#44546F',
  baseline: '#8590A2',
  link: '#626F86',
  weekend: '#F1F2F4',
  selected: '#E9F2FF',
  staged: '#B65C02',
  categories: ['#257DE0', '#F47230', '#00B894', '#F2A600', '#EE7FAC', '#008A17', '#6A4CE2'],
};

export const DARK_THEME: ChartTheme = {
  surface: '#1D2125',
  sunken: '#161A1D',
  border: '#38414A',
  text: '#C7D1DB',
  textSubtle: '#9FADBC',
  inverse: '#FFFFFF',
  primary: '#1D7AFC',
  primaryDark: '#0C66E4',
  critical: '#E2483D',
  criticalDark: '#AE2E24',
  done: '#22A06B',
  doneDark: '#1F845A',
  summary: '#9FADBC',
  baseline: '#738496',
  link: '#8C9BAB',
  weekend: '#22272B',
  selected: '#1C2B41',
  staged: '#F5CD47',
  categories: ['#338CED', '#E76624', '#00A888', '#D28E05', '#E24D8B', '#0AAC23', '#9887EF'],
};

export function currentTheme(): ChartTheme {
  return document.documentElement.dataset.colorMode === 'dark' ? DARK_THEME : LIGHT_THEME;
}

/** Calls back when Jira switches between light and dark. */
export function onThemeChange(callback: () => void): () => void {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-color-mode', 'data-theme'] });
  return () => observer.disconnect();
}
