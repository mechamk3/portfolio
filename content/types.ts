export type ProjectKind = "work" | "personal";
export type ExperienceTone = "ok" | "pilot";
/** Product shot is framed in a laptop, a phone, or both. */
export type ProjectDevice = "laptop" | "mobile" | "both";

export type ProjectItem = {
  name: string;
  year: string;
  tagline: string;
  description?: string;
  stack: string[];
  slug?: string;
  /** true once the project has a real details page (otherwise the card does not link) */
  detailsReady?: boolean;
  /**
   * Product shot of the app sitting in a laptop or phone.
   * Omit to show a matching device placeholder until the image is ready.
   */
  cover?: string;
  /** Which device the cover (or its placeholder) should sit in. Defaults to laptop. */
  device?: ProjectDevice;
  badge?: string;
  live?: string;
  liveUrl?: string;
  source?: string;
  sourceUrl?: string;
  status: string;
  tone: ExperienceTone;
  kind: ProjectKind;
};