import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";
import { motion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "./animations/MagneticButton";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const links = ["about", "skills", "projects", "contact"];

  const { scrollY } = useScroll();
  const navBackground = useTransform(
    scrollY,
    [0, 50],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.8)"]
  );
  
  // We'll rely on the existing Tailwind classes for dark mode glass, 
  // but Framer Motion handles the slide-in.

  return (
    <div className="fixed top-6 w-full flex justify-center z-50 px-4 pointer-events-none">
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="pointer-events-auto w-full max-w-5xl flex px-6 items-center py-3 justify-between bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-slate-200/50 dark:border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.1)] dark:shadow-[0_10px_40px_rgba(0,0,0,0.5)] rounded-full transition-colors duration-300 relative"
      >
        <div className="flex gap-2 items-center">
          <div className="items-center justify-center rounded-full p-1.5 bg-blue-600/20 border border-blue-500/30 backdrop-blur-md">
            <p className="text-lg text-blue-600 dark:text-blue-400 font-bold">AD</p>
          </div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight transition-colors">Abhishek Dhiman</h1>
        </div>
        
        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8">
            {links.map((item, index) => (
              <li key={index}>
                <a
                  href={`#${item}`}
                  className="text-sm capitalize font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors cursor-pointer block tracking-wide"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4 border-l border-slate-200 dark:border-white/10 pl-6">
            <ThemeToggle />
            <MagneticButton 
              href="#contact" 
              className="inline-block bg-blue-600 hover:bg-blue-500 transition-all duration-300 px-6 py-2.5 rounded-full text-white font-semibold text-sm shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_rgba(37,99,235,0.6)] border border-blue-500/50"
            >
              Let&apos;s Connect
            </MagneticButton>
          </div>
        </div>

        {/* Mobile Toggle & Theme */}
        <div className="md:hidden flex items-center gap-4">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-900 dark:text-white focus:outline-none transition-colors p-2"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden absolute top-[calc(100%+16px)] left-0 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200 dark:border-white/10 shadow-2xl rounded-3xl transition-colors duration-300 overflow-hidden">
            <div className="px-6 py-4 flex flex-col gap-2">
              {links.map((item) => (
                <a
                  key={item}
                  href={`#${item}`}
                  onClick={() => setIsOpen(false)}
                  className="text-base capitalize font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 dark:text-slate-200 dark:hover:text-blue-400 dark:hover:bg-white/10 px-4 py-3 rounded-xl transition-all"
                >
                  {item}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-2 text-center bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-blue-500/20"
              >
                Let's Connect
              </a>
            </div>
          </div>
        )}
      </motion.nav>
    </div>
  );
};

export default Navbar;
