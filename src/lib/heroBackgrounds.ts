export type HeroBackgroundId =
  | "particle"
  | "kinetic"
  | "parametric"
  | "architectural";

export interface HeroBackgroundOption {
  id: HeroBackgroundId;
  label: string;
  videoBasePath?: string;
  durationMs: number;
}

export const HERO_BACKGROUNDS: readonly HeroBackgroundOption[] = [
  {
    id: "particle",
    label: "Particle",
    durationMs: 10800,
  },
  {
    id: "kinetic",
    label: "Kinetic",
    videoBasePath: "/videos/hero-bg-ribbons",
    durationMs: 6000,
  },
  {
    id: "parametric",
    label: "Parametric",
    videoBasePath: "/videos/hero-bg-topography",
    durationMs: 6000,
  },
  {
    id: "architectural",
    label: "Architectural",
    videoBasePath: "/videos/hero-bg-prism",
    durationMs: 6000,
  },
] as const;
