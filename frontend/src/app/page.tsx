import Hero from "@/components/sections/Hero";
import AboutMe from "@/components/sections/AboutMe";
import ProfessionalExperience from "@/components/sections/ProfessionalExperience";
import Education from "@/components/sections/Education";
import LeadershipExperience from "@/components/sections/LeadershipExperience";
import Projects from "@/components/sections/Projects";
import Certificates from "@/components/sections/Certificates";
import Contact from "@/components/sections/Contact";
import Reveal from "@/components/ui/Reveal";
import { certificates, projects } from "@/lib/content";

export default function Home() {
  return (
    <main className="relative bg-[#0a0a0a] overflow-x-clip [touch-action:pan-y_pinch-zoom]">
      <section id="home" className="relative h-screen w-full overflow-hidden">
        <Hero />
      </section>

      <Reveal id="about" className="relative z-30 -mt-1">
        <AboutMe />
      </Reveal>

      <Reveal id="experience" className="relative z-20 -mt-1">
        <ProfessionalExperience />
      </Reveal>

      <Reveal id="education" className="relative z-20 -mt-1">
        <Education />
      </Reveal>

      <Reveal id="leadership" className="relative z-20 -mt-1">
        <LeadershipExperience />
      </Reveal>

      <Reveal id="projects" className="relative z-20 -mt-1">
        <Projects projects={projects.slice(0, 6)} />
      </Reveal>

      <Reveal id="certificates" className="relative z-[15] -mt-1">
        <Certificates certificates={certificates} />
      </Reveal>

      <Reveal id="contact" className="relative z-10 -mt-1">
        <Contact />
      </Reveal>
    </main>
  );
}
