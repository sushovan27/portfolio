import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { FeaturedWork } from "@/components/featured-work";
import { MoreWork } from "@/components/more-work";
import { ProjectIndex } from "@/components/project-index";
import { Now } from "@/components/now";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Reveal } from "@/components/reveal";
import { Parallax } from "@/components/parallax";
import { SmoothScroll } from "@/components/smooth-scroll";
import { World } from "@/components/world/world";
import profile from "@/content/profile.json";
import skills from "@/content/skills.json";
import { featuredProjects } from "@/lib/projects";

const SITE_URL = "https://sushovanhalder.me";

// Structured data for search engines: who this is and what they made. Facts only from content/*.json.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: profile.name,
      url: SITE_URL,
      description: profile.shortBio,
      jobTitle: "Computer Science student",
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: profile.education.institution,
        address: profile.education.location,
      },
      knowsAbout: (skills as { name: string }[]).map((g) => g.name),
      sameAs: profile.githubProfiles.map((g) => g.url),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Sushovan Halder",
      inLanguage: "en",
      author: { "@id": `${SITE_URL}/#person` },
    },
    ...featuredProjects.map((p) => ({
      "@type": "SoftwareSourceCode",
      name: p.name,
      description: p.summary,
      url: p.liveUrl ?? p.repositoryUrl ?? `${SITE_URL}/#${p.slug}`,
      ...(p.repositoryUrl ? { codeRepository: p.repositoryUrl } : {}),
      programmingLanguage: p.stack,
      author: { "@id": `${SITE_URL}/#person` },
    })),
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escaped so text in the JSON can never close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <World />
      <SiteHeader />
      <main id="main" className="relative z-10">
        <Hero />
        <FeaturedWork />
        <MoreWork />
        <ProjectIndex />
        <Now />
        <About />
      </main>
      <Contact />
      <Reveal />
      <Parallax />
      <SmoothScroll />
    </>
  );
}
