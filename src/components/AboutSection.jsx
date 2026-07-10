import { motion } from "framer-motion";

const AboutSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="about" className="w-full transition-colors duration-300">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Top Split Section: Image and Text */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Sticky Left Image */}
          <motion.div variants={itemVariants} className="relative lg:sticky lg:top-32 z-10">
            <div className="overflow-hidden rounded-[40px] shadow-[0_20px_50px_rgba(15,23,42,0.1)] dark:shadow-[0_0_50px_rgba(37,99,235,0.15)] border border-slate-200 dark:border-white/10 transition-colors duration-300 relative group">
              <motion.div 
                className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
              />
              <img
                src="/images/about-image-new.png"
                alt="Premium Developer Workspace"
                className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Floating Glass Box */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-8 -right-4 lg:-right-10 w-64 rounded-3xl bg-white/70 dark:bg-slate-900/70 p-5 shadow-[0_10px_40px_rgba(0,0,0,0.1)] dark:shadow-[0_0_40px_rgba(0,0,0,0.4)] border border-white/60 dark:border-white/10 backdrop-blur-2xl transition-colors duration-300 z-20"
            >
              <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-500">1.5+</h1>
              <p className="mt-2 text-sm leading-tight font-medium text-slate-700 dark:text-slate-300 transition-colors duration-300">
                Years of intensive hands-on experience building full-stack applications.
              </p>
            </motion.div>
          </motion.div>

          {/* Scrolling Right Text */}
          <div className="flex flex-col justify-center h-full gap-10 lg:pl-4 mt-16 lg:mt-0 pb-4">
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-3 mb-6">
                <p className="text-blue-600 dark:text-blue-400 font-bold tracking-[0.2em] uppercase text-xs">
                  About Me
                </p>
                <div className="bg-blue-600/50 dark:bg-blue-400/50 w-16 h-0.5 rounded-full"></div>
              </div>

              <div className="space-y-6">
                <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white leading-[1.1] transition-colors duration-300">
                  Turning complex problems into elegant, scalable solutions.
                </h2>
                <div className="w-20 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mt-6 mb-8"></div>
                
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg transition-colors duration-300">
                  I am a dedicated MERN Stack Developer with <strong className="text-slate-900 dark:text-white font-semibold">1.5+ years</strong> of
                  intensive hands-on experience working with React, Next.js,
                  Node.js, and MongoDB. My journey in web development is driven by
                  a passion for building intuitive, high-performance applications
                  that solve real-world problems.
                </p>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg transition-colors duration-300">
                  I specialize in frontend development, creating responsive and
                  dynamic user interfaces, while also possessing strong
                  capabilities in robust API integration and backend architecture.
                  I thrive on problem-solving and continuously learning new
                  technologies to deliver clean, maintainable code.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 4 Cards in 1 Row (Full Width) */}
        <motion.div variants={itemVariants} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-16">
          {/* Card 1: Frontend */}
          <motion.div 
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="group relative overflow-hidden rounded-[32px] bg-white dark:bg-white/5 shadow-xl dark:shadow-lg backdrop-blur-md transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[32px]"></div>
            <div className="absolute -inset-px bg-gradient-to-br from-blue-500/30 to-purple-500/30 opacity-0 group-hover:opacity-100 rounded-[32px] transition-opacity duration-500 pointer-events-none -z-10"></div>
            
            <div className="relative p-6 border border-slate-200 dark:border-white/10 rounded-[32px] h-full bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm z-10 transition-colors duration-300">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 dark:bg-blue-600/20 text-blue-600 dark:text-blue-400 text-2xl border border-blue-200 dark:border-blue-500/30 shadow-inner">
                💻
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white transition-colors duration-300">
                Frontend Focus
              </h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 transition-colors duration-300 leading-relaxed">
                Crafting pixel-perfect, responsive UI with React and Tailwind CSS.
              </p>
            </div>
          </motion.div>

          {/* Card 2: UI/UX (Frontend related) */}
          <motion.div 
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="group relative overflow-hidden rounded-[32px] bg-white dark:bg-white/5 shadow-xl dark:shadow-lg backdrop-blur-md transition-all duration-300 hover:shadow-2xl hover:shadow-pink-500/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[32px]"></div>
            <div className="absolute -inset-px bg-gradient-to-br from-pink-500/30 to-rose-500/30 opacity-0 group-hover:opacity-100 rounded-[32px] transition-opacity duration-500 pointer-events-none -z-10"></div>

            <div className="relative p-6 border border-slate-200 dark:border-white/10 rounded-[32px] h-full bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm z-10 transition-colors duration-300">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-100 dark:bg-pink-600/20 text-pink-600 dark:text-pink-400 text-2xl border border-pink-200 dark:border-pink-500/30 shadow-inner">
                🎨
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white transition-colors duration-300">
                UI & Design
              </h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 transition-colors duration-300 leading-relaxed">
                Translating Figma designs into accessible, pixel-perfect interfaces.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Backend */}
          <motion.div 
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="group relative overflow-hidden rounded-[32px] bg-white dark:bg-white/5 shadow-xl dark:shadow-lg backdrop-blur-md transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[32px]"></div>
            <div className="absolute -inset-px bg-gradient-to-br from-purple-500/30 to-blue-500/30 opacity-0 group-hover:opacity-100 rounded-[32px] transition-opacity duration-500 pointer-events-none -z-10"></div>

            <div className="relative p-6 border border-slate-200 dark:border-white/10 rounded-[32px] h-full bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm z-10 transition-colors duration-300">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 dark:bg-purple-600/20 text-purple-600 dark:text-purple-400 text-2xl border border-purple-200 dark:border-purple-500/30 shadow-inner">
                🔌
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white transition-colors duration-300">
                API Integration
              </h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 transition-colors duration-300 leading-relaxed">
                Building and consuming robust RESTful APIs with Node.js and Express.
              </p>
            </div>
          </motion.div>

          {/* Card 4: Education */}
          <motion.div 
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="group relative overflow-hidden rounded-[32px] bg-white dark:bg-white/5 shadow-xl dark:shadow-lg backdrop-blur-md transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[32px]"></div>
            <div className="absolute -inset-px bg-gradient-to-br from-emerald-500/30 to-teal-500/30 opacity-0 group-hover:opacity-100 rounded-[32px] transition-opacity duration-500 pointer-events-none -z-10"></div>

            <div className="relative p-6 border border-slate-200 dark:border-white/10 rounded-[32px] h-full bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm z-10 transition-colors duration-300">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-600/20 text-emerald-600 dark:text-emerald-400 text-2xl border border-emerald-200 dark:border-emerald-500/30 shadow-inner">
                🎓
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white transition-colors duration-300">
                MCA Graduate
              </h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 transition-colors duration-300 leading-relaxed">
                Master of Computer Applications with a strong foundation in modern software engineering.
              </p>
            </div>
          </motion.div>
        </motion.div>

      </motion.div>
    </section>
  );
};

export default AboutSection;
