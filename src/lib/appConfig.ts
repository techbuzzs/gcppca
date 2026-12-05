export const themes = {
  "paper-light": "Paper Light",
  "terminal-dark": "Terminal Dark",
  "tactile-pop": "Tactile Pop",
  "editorial-warm": "Editorial Warm",
  "midnight-indigo": "Midnight Indigo",
} as const;

export type Theme = keyof typeof themes;

export const APP_CONFIG = {
  APP_ID: "61",
  APP_SLUG: "gcppca",
  APP_NAME: "Google Cloud PCA Practice Lab",
  APP_SHORT_NAME: "GCP PCA",
  APP_TAGLINE: "Master Google Cloud Professional Cloud Architect case studies, service trade-offs, and scenario drills offline.",
  CATEGORY: "study",
  DEFAULT_THEME: "paper-light" as Theme,
};
