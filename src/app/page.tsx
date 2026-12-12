import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { FeaturedWork } from "@/components/featured-work";
import { MoreWork } from "@/components/more-work";
import { ProjectIndex } from "@/components/project-index";
import { Now } from "@/components/now";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Reveal } from "@/components/reveal";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <FeaturedWork />
        <MoreWork />
        <ProjectIndex />
        <Now />
        <About />
      </main>
      <Contact />
      <Reveal />
    </>
  );
}
