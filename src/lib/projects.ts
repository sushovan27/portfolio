import projectsData from "@/content/projects.json";

export type Area = "web" | "systems" | "security" | "hackathon" | "writing";

export type Project = {
  slug: string;
  name: string;
  kind: string;
  areas: Area[];
  tagline?: string;
  summary: string;
  stack: string[];
  repositoryUrl: string | null;
  liveUrl: string | null;
  recognition?: string;
  /** Shows the project as a large case study under "Selected work", in file order. */
  feature?: Feature;
  /** Shows the project as one of the smaller cards after the case studies. */
  card?: boolean;
};

export type Feature = {
  layout: "dark" | "light";
  color: string;
  colorSoft: string;
  badge?: string;
  /** Hero "Latest" line, read after the project name. Only the first featured project's is used. */
  latest?: string;
  detailsTitle?: string;
  details?: { label: string; text: string }[];
  note?: string;
  quote?: string;
  images?: { src: string; alt: string; width: number; height: number }[];
};

export const projects = projectsData as Project[];
export const featuredProjects = projects.filter((p) => p.feature) as (Project & { feature: Feature })[];
export const cardProjects = projects.filter((p) => p.card);

export function displayHost(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}
