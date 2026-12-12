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
import { World } from "@/components/world/world";

export default function HomePage() {
  return (
    <>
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
    </>
  );
}
