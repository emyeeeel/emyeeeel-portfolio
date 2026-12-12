import usePageMeta from "../hooks/usePageMeta.js";
import Hero from "../components/Hero.jsx";
import WorkTransition from "../components/WorkTransition.jsx";
import WorkStack from "../components/WorkStack.jsx";
import ServicesJourney from "../components/ServicesJourney.jsx";
import Skills from "../components/Skills.jsx";
import ProcessReveal from "../components/ProcessReveal.jsx";
import AboutInteractive from "../components/AboutInteractive.jsx";
import Experience from "../components/Experience.jsx";
import projects from "../data/projects.js";

const featuredProjects = projects.filter((project) => project.featured);

function Home() {
  usePageMeta({
    title: "Amiel Catado (emyeeeel) — Software Developer & Automation, Cebu",
    description:
      "Amiel Catado (Mary Amiel Riva Catado), a freelance software developer and AI automation specialist in Cebu, Philippines. Web apps, workflow automation with n8n, HubSpot CRM clean-up and reporting.",
  });

  return (
    <>
      <Hero />
      <WorkTransition />
      {/* Proof first (work, the tools behind it, the roles behind it),
          then the person, then working together: how, what, and the ask. */}
      <WorkStack projects={featuredProjects} />
      <Skills />
      <Experience />
      <AboutInteractive />
      <ProcessReveal />
      <ServicesJourney />
    </>
  );
}

export default Home;
