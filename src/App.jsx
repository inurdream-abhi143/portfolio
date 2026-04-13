import "./App.css";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSections from "./components/SkillsSection";
import ProjectSection from "./components/ProjectSection";
import ContactSection from "./components/ContactSection";

function App() {
  return (
    <div className="min-h-screen bg-linear-to-br from-[#eef4fb] to-[#f8fafc] text-slate-900">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-16 space-y-32">
        <HeroSection />

        <section id="about" className="scroll-mt-20">
          <AboutSection />
        </section>

        <section id="skills" className="scroll-mt-20">
          <SkillsSections />
        </section>

        <section id="projects" className="scroll-mt-20">
          <ProjectSection />
        </section>

        <section id="contact" className="scroll-mt-20">
          <ContactSection />
        </section>
      </main>
    </div>
  );
}

export default App;
