import "./App.css";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSections from "./components/SkillsSection";
import ProjectSection from "./components/ProjectSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import MouseGlow from "./components/animations/MouseGlow";
import { ThemeProvider } from "./context/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-200 font-sans selection:bg-blue-500/30 overflow-x-hidden relative transition-colors duration-300">
        <MouseGlow />
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Ambient Background Glows */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
              <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-300/40 dark:bg-blue-600/20 blur-[120px] animate-blob mix-blend-multiply dark:mix-blend-screen transition-colors duration-500"></div>
              <div className="absolute top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-purple-300/40 dark:bg-purple-600/20 blur-[120px] animate-blob animation-delay-2000 mix-blend-multiply dark:mix-blend-screen transition-colors duration-500"></div>
              <div className="absolute -bottom-[20%] left-[20%] w-[50%] h-[50%] rounded-full bg-emerald-300/40 dark:bg-emerald-600/20 blur-[120px] animate-blob animation-delay-4000 mix-blend-multiply dark:mix-blend-screen transition-colors duration-500"></div>
            </div>

            <div className="relative z-10">
              <Navbar />

              <main className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-24 md:space-y-32">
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
              
              <Footer />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </ThemeProvider>
  );
}

export default App;
