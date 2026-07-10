import { SkillsArr } from "../data/constants";
import { 
  FaCode, FaServer, FaTools, FaStar, FaRocket, FaCheckCircle, 
  FaFolderOpen, FaAward, FaPaintBrush, FaLayerGroup
} from "react-icons/fa";
import { 
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiJavascript, SiBootstrap,
  SiNodedotjs, SiExpress, SiMongodb, SiJsonwebtokens,
  SiGit, SiGithub, SiVite, SiVercel, SiPostman, SiRender, SiWordpress, SiFigma
} from "react-icons/si";
import { TbApi, TbBrandVscode } from "react-icons/tb";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";

const SkillCard = ({ item, itemVariants, getTopIcon, getTechIcon, getFocusIcon }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ currentTarget, clientX, clientY }) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  return (
    <motion.div
      variants={itemVariants}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col w-full bg-white dark:bg-slate-900/50 shadow-xl dark:shadow-[0_0_30px_rgba(0,0,0,0.3)] border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-blue-500/30 rounded-3xl overflow-hidden backdrop-blur-md transition-colors"
    >
      {/* Premium Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100 z-0"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(59,130,246,0.15),
              transparent 80%
            )
          `,
        }}
      />
      
      <div className="relative z-10 flex flex-col h-full">
        {/* Top Bar */}
        <div className="p-8 pb-6 border-b border-slate-200 dark:border-white/5">
          <div className="flex justify-between items-start mb-8">
            {getTopIcon(item.id)}
            <div className="bg-slate-100 dark:bg-slate-800/50 text-blue-600 dark:text-blue-400 text-xs font-semibold px-3 py-1.5 rounded-full border border-slate-200 dark:border-blue-500/20">
              {item.techCount}
            </div>
          </div>
          
          {/* Typography */}
          <h3 className="font-bold text-2xl text-slate-900 dark:text-white mb-3 transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
            {item.title}
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed min-h-16">
            {item.description}
          </p>
        </div>

        {/* Inner Grid */}
        <div className="p-6 grow flex flex-col justify-between bg-slate-50 dark:bg-slate-900/20">
          <div className="grid grid-cols-2 gap-3 mb-6">
            {item.skills.map((skill, idx) => {
              const tech = getTechIcon(skill);
              return (
                <div 
                  key={idx}
                  className="flex items-center gap-2.5 bg-white dark:bg-slate-800/60 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-white/5 hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] transition-all cursor-default"
                >
                  <div className={`text-lg ${tech.color}`}>
                    {tech.icon}
                  </div>
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                    {skill}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Focus Area */}
          <div className="flex items-center gap-3 bg-white dark:bg-slate-800/40 p-3 rounded-xl border border-slate-200 dark:border-white/5 group-hover:border-slate-300 dark:group-hover:border-white/20 transition-colors">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-white/10 ${item.focusIconColor}`}>
              {getFocusIcon(item.id)}
            </div>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-slate-300 transition-colors">
              <span className={`font-semibold ${item.focusIconColor}`}>Focus:</span> {item.focus}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const SkillsSections = () => {
  // Helper for Top Bar Icons
  const getTopIcon = (id) => {
    switch (id) {
      case 1: return <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-600 shadow-[0_0_20px_rgba(99,102,241,0.5)]"><FaCode className="text-white text-xl" /></div>;
      case 2: return <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-500/20 border border-blue-500/30 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)]"><FaServer className="text-xl" /></div>;
      case 3: return <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]"><FaTools className="text-xl" /></div>;
      default: return null;
    }
  };

  // Helper for Focus Icon
  const getFocusIcon = (id) => {
    switch (id) {
      case 1: return <FaStar />;
      case 2: return <FaRocket />;
      case 3: return <FaCheckCircle />;
      default: return null;
    }
  };

  // Helper for individual tech icons and colors
  const getTechIcon = (skillName) => {
    switch (skillName) {
      case "React": return { icon: <SiReact />, color: "text-[#61DAFB]" };
      case "Next.js": return { icon: <SiNextdotjs />, color: "text-slate-900 dark:text-white" };
      case "TypeScript": return { icon: <SiTypescript />, color: "text-[#3178C6]" };
      case "Tailwind CSS": return { icon: <SiTailwindcss />, color: "text-[#06B6D4]" };
      case "JavaScript": return { icon: <SiJavascript />, color: "text-[#F7DF1E]" };
      case "Bootstrap": return { icon: <SiBootstrap />, color: "text-[#7952B3]" };
      case "Wordpress": return { icon: <SiWordpress />, color: "text-[#21759B]" };
      case "CMS Crafter": return { icon: <FaLayerGroup />, color: "text-purple-500" };
      
      case "Node.js": return { icon: <SiNodedotjs />, color: "text-[#339933]" };
      case "Express.js": return { icon: <SiExpress />, color: "text-slate-900 dark:text-white" };
      case "MongoDB": return { icon: <SiMongodb />, color: "text-[#47A248]" };
      case "REST APIs": return { icon: <TbApi />, color: "text-blue-400" };
      case "JSON Web Tokens": return { icon: <SiJsonwebtokens />, color: "text-[#000000] dark:text-pink-500" };
      
      case "Git": return { icon: <SiGit />, color: "text-[#F05032]" };
      case "GitHub": return { icon: <SiGithub />, color: "text-slate-900 dark:text-white" };
      case "Vite": return { icon: <SiVite />, color: "text-[#646CFF]" };
      case "Vercel": return { icon: <SiVercel />, color: "text-slate-900 dark:text-white" };
      case "Postman": return { icon: <SiPostman />, color: "text-[#FF6C37]" };
      case "VS Code": return { icon: <TbBrandVscode />, color: "text-[#007ACC]" };
      case "Render": return { icon: <SiRender />, color: "text-[#46E3B7]" };
      case "basic Design": return { icon: <FaPaintBrush />, color: "text-[#F24E1E]" };
      
      default: return { icon: <FaCode />, color: "text-slate-500" };
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section className="w-full transition-colors duration-300">
      <motion.div 
        className="flex flex-col gap-6 justify-center items-center text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-4 mb-2">
          <div className="w-12 h-[1px] bg-slate-400 dark:bg-slate-600"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600"></div>
          <p className="text-blue-600 dark:text-blue-400 font-semibold tracking-widest uppercase text-xs">
            EXPERTISE
          </p>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600"></div>
          <div className="w-12 h-[1px] bg-slate-400 dark:bg-slate-600"></div>
        </div>
        <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-tight max-w-2xl transition-colors duration-300">
          Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Arsenal</span>
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-md leading-relaxed text-sm lg:text-base transition-colors duration-300 mt-2">
          The tools and technologies I use to bring ideas to life and build efficient, scalable solutions.
        </p>
      </motion.div>

      <motion.div 
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {SkillsArr.map((item, index) => (
          <SkillCard 
            key={index} 
            item={item} 
            itemVariants={itemVariants} 
            getTopIcon={getTopIcon} 
            getTechIcon={getTechIcon} 
            getFocusIcon={getFocusIcon} 
          />
        ))}
      </motion.div>

      {/* Bottom Stats Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="w-full bg-white dark:bg-slate-900/50 rounded-3xl border border-slate-200 dark:border-white/10 shadow-xl dark:shadow-[0_0_30px_rgba(0,0,0,0.3)] backdrop-blur-xl p-6 lg:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 items-center"
      >
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 lg:border-r border-slate-200 dark:border-white/10 pr-4">
          <div className="w-12 h-12 bg-purple-100 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20 rounded-2xl flex items-center justify-center text-purple-600 dark:text-purple-400 text-xl shrink-0">
            <FaCode />
          </div>
          <div className="text-center lg:text-left">
            <h4 className="text-xl font-bold text-slate-900 dark:text-white">17+</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">Technologies</p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 md:border-r border-slate-200 dark:border-white/10 pr-4">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 text-xl shrink-0">
            <FaFolderOpen />
          </div>
          <div className="text-center lg:text-left">
            <h4 className="text-xl font-bold text-slate-900 dark:text-white">20+</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">Projects Built</p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 lg:border-r border-slate-200 dark:border-white/10 pr-4">
          <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 text-xl shrink-0">
            <FaAward />
          </div>
          <div className="text-center lg:text-left">
            <h4 className="text-xl font-bold text-slate-900 dark:text-white">Current</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">Jr Web Developer</p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4">
          <div className="w-12 h-12 bg-orange-100 dark:bg-orange-500/10 border border-orange-200 dark:border-orange-500/20 rounded-2xl flex items-center justify-center text-orange-600 dark:text-orange-400 text-xl shrink-0">
            <FaRocket />
          </div>
          <div className="text-center lg:text-left">
            <h4 className="text-xl font-bold text-slate-900 dark:text-white">Always</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">Learning & Exploring</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default SkillsSections;
