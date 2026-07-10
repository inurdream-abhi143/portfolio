import { featuredProject } from "../data/constants";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const ProjectSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="projects" className="w-full transition-colors duration-300">
      <motion.div 
        className="flex flex-col items-center text-center mb-20"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <p className="text-blue-600 dark:text-blue-400 font-bold tracking-[0.2em] uppercase text-xs">
            Portfolio
          </p>
          <div className="bg-blue-600/50 dark:bg-blue-400/50 w-16 h-0.5 rounded-full"></div>
        </div>
        <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white leading-[1.1] transition-colors duration-300">
          Featured Projects
        </h2>
        <div className="w-20 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mt-6"></div>
      </motion.div>

      <motion.div 
        className="grid lg:grid-cols-2 gap-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {featuredProject.map((project) => (
          <motion.div
            key={project.id}
            variants={itemVariants}
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="group relative bg-white dark:bg-slate-900/50 rounded-[40px] overflow-hidden border border-slate-200 dark:border-white/10 shadow-[0_20px_50px_rgba(15,23,42,0.05)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] hover:shadow-2xl hover:shadow-blue-500/20 dark:hover:shadow-blue-500/10 backdrop-blur-md transition-all duration-500"
          >
            {/* Image Container with Hover Overlay */}
            <div className="aspect-[16/10] relative overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" 
              />
              
              {/* Glassmorphic Overlay on Hover */}
              <div className="absolute inset-0 bg-slate-900/40 dark:bg-slate-900/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-6">
                <a 
                  href={project.liveLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center transform translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-75 shadow-[0_0_20px_rgba(37,99,235,0.8)] hover:bg-blue-500 hover:scale-110"
                  aria-label="View Live Project"
                >
                  <FaExternalLinkAlt className="text-xl" />
                </a>
                <a 
                  href={project.gitLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-full bg-white text-slate-900 flex items-center justify-center transform translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 shadow-[0_0_20px_rgba(255,255,255,0.8)] hover:bg-slate-100 hover:scale-110"
                  aria-label="View Source Code"
                >
                  <FaGithub className="text-2xl" />
                </a>
              </div>
            </div>

            {/* Content Container */}
            <div className="p-8 lg:p-10 relative">
              <div className="absolute top-0 right-10 -translate-y-1/2 flex flex-wrap gap-2 justify-end">
                {/* We render max 2 tech tags floating on the border for a cool effect */}
                {project.techStack.slice(0, 2).map((tech, idx) => (
                  <span
                    key={idx}
                    className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-1.5 rounded-full text-xs font-bold shadow-lg transform -rotate-2"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 transition-colors duration-300">
                {project.title}
              </h3>
              
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base transition-colors duration-300 mb-8">
                {project.description}
              </p>

              {/* Remaining Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-white/10 hover:border-blue-500/50 dark:hover:border-blue-400/50 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default ProjectSection;
