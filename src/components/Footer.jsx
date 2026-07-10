import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="w-full relative mt-32 transition-colors duration-300">
      {/* Premium Glowing Top Border */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 dark:via-blue-400/50 to-transparent shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
      
      <div className="w-full bg-white dark:bg-slate-950/50 backdrop-blur-xl py-12 relative z-10 transition-colors duration-300">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8"
        >
          {/* Logo / Brand */}
          <div className="flex items-center gap-3">
            <div className="items-center justify-center rounded-2xl p-2 bg-blue-50 dark:bg-blue-600/10 border border-blue-200 dark:border-blue-500/20 transition-colors duration-300 shadow-inner">
              <p className="text-sm text-blue-600 dark:text-blue-400 font-extrabold tracking-wider">AD</p>
            </div>
            <p className="text-slate-900 dark:text-white font-bold text-lg tracking-tight transition-colors duration-300">Abhishek Dhiman</p>
          </div>
          
          {/* Social Links */}
          <div className="flex items-center gap-6">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="group relative w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all" aria-label="GitHub">
              <FaGithub className="text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white text-xl transition-colors" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="group relative w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-blue-500/30 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all" aria-label="LinkedIn">
              <FaLinkedin className="text-slate-600 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 text-xl transition-colors" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="group relative w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-blue-400/30 hover:shadow-[0_0_15px_rgba(96,165,250,0.3)] transition-all" aria-label="Twitter">
              <FaTwitter className="text-slate-600 dark:text-slate-400 group-hover:text-blue-500 dark:group-hover:text-blue-400 text-xl transition-colors" />
            </a>
          </div>

          {/* Copyright & Badge */}
          <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-right">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium transition-colors duration-300">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
            <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 hidden md:block"></div>
            <img 
              src="https://komarev.com/ghpvc/?username=abhishekdhimanportfolio&color=blue&style=flat-square&label=VISITORS" 
              alt="visitor badge" 
              className="h-6 opacity-80 hover:opacity-100 transition-opacity rounded-md"
            />
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
