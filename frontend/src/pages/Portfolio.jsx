import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Skills from "../components/sections/Skills";
import Projects from "../components/sections/Projects";
import Contact from "../components/sections/Contact";

function Portfolio() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <Hero />

      <About />

      <Skills />

      <Projects />

      <Contact />

    </div>
  );
}

export default Portfolio;