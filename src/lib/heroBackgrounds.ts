export type HeroBackgroundId =
  | "particle"
  | "kinetic"
  | "parametric"
  | "architectural";

export interface HeroBackgroundOption {
  id: HeroBackgroundId;
  label: string;
  videoBasePath?: string;
}

export const HERO_BACKGROUNDS: readonly HeroBackgroundOption[] = [
  {
    id: "particle",
    label: "Particle",
  },
  {
    id: "kinetic",
    label: "Kinetic",
    videoBasePath: "/videos/hero-bg-ribbons",
  },
  {
    id: "parametric",
    label: "Parametric",
    videoBasePath: "/videos/hero-bg-topography",
  },
  {
    id: "architectural",
    label: "Architectural",
    videoBasePath: "/videos/hero-bg-prism",
  },
] as const;
