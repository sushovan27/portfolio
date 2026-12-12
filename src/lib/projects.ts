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
};

export const projects = projectsData as Project[];

export function getProject(slug: string): Project {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
}

export function displayHost(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}
