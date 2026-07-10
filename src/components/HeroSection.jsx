import { useState, useEffect, useRef } from "react";
import { FaReact, FaNodeJs, FaDownload } from "react-icons/fa";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import MagneticButton from "./animations/MagneticButton";

const roles = ["MERN Stack Developer", "Frontend Specialist", "UI/UX Enthusiast"];
const heroImages = [
  "/images/abhi-image.png",
  "/images/abhishek-profile-1.png",
  "/images/abhishek-profile-2.png",
  "/images/abhishek-profile-3.png",
  "/images/abhishek-profile-4.png"
];

const HeroSection = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const [currentImage, setCurrentImage] = useState(0);
  const imgRef = useRef(null);

  // 3D Tilt Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-200, 200], [15, -15]);
  const rotateY = useTransform(smoothX, [-200, 200], [-15, 15]);

  const handleMouseMove = (e) => {
    if (!imgRef.current) return;
    const rect = imgRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleDownload = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("/pdf/Abhishek_Dhiman_MERN_Resume.pdf");
      if (!response.ok) throw new Error("Network response was not ok");
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.style.display = "none";
      a.href = url;
      // Force download attribute
      a.setAttribute("download", "Abhishek_Dhiman_MERN_Resume.pdf");
      document.body.appendChild(a);
      a.click();
      
      // Cleanup
      setTimeout(() => {
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }, 100);
    } catch (error) {
      console.error(error);
      alert("Failed to download resume. Please try again.");
    }
  };

  useEffect(() => {
    const roleInterval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3500);
    
    const imageInterval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4500);

    return () => {
      clearInterval(roleInterval);
      clearInterval(imageInterval);
    };
  }, []);

  // Animation variants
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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="w-full min-h-[calc(100vh-80px)] flex items-center relative transition-colors duration-300">
      <motion.div 
        className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-16 lg:gap-8 items-center relative z-10 w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* LEFT CONTENT */}
        <div className="flex flex-col items-start gap-8 z-20">
          <motion.div variants={itemVariants} className="inline-flex items-center gap-3 rounded-full bg-slate-100/80 dark:bg-slate-900/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-600 dark:text-slate-300 shadow-sm border border-slate-300 dark:border-white/10 backdrop-blur-md transition-colors duration-300">
            <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.8)]"></span>
            Currently Working
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight transition-colors duration-300">
              Hi, I&apos;m{" "}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 dark:from-blue-400 dark:via-purple-500 dark:to-blue-400 bg-[length:200%_auto] animate-gradient pb-2">
                Abhishek Dhiman
              </span>
            </h1>
            
            <div className="h-10 flex items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentRole}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="text-xl md:text-2xl lg:text-3xl font-semibold text-slate-700 dark:text-slate-300 transition-colors duration-300 absolute"
                >
                  {roles[currentRole]}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="max-w-xl text-base md:text-lg leading-8 text-slate-600 dark:text-slate-400 transition-colors duration-300 pt-2">
              I build responsive web applications using React, Next.js, and
              Node.js. Focused on clean UI and real-world projects that solve
              complex problems.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto">
            <MagneticButton onClick={handleDownload} className="inline-flex w-full sm:w-auto items-center gap-2 justify-center rounded-full bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-300 hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] border border-blue-500/50 hover:border-blue-400">
              <FaDownload className="text-white" /> Download Resume
            </MagneticButton>
            <MagneticButton href="#contact" className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-slate-300 dark:border-white/20 bg-slate-100/50 dark:bg-white/5 px-8 py-3.5 text-sm font-semibold text-slate-700 dark:text-slate-200 transition-all duration-300 hover:bg-slate-200 dark:hover:bg-white/10 hover:border-slate-400 dark:hover:border-white/30 backdrop-blur-md shadow-sm hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              Contact Me →
            </MagneticButton>
          </motion.div>
        </div>

        {/* RIGHT IMAGE (3D TILT) */}
        <motion.div 
          variants={itemVariants} 
          className="relative flex justify-center mt-12 lg:mt-0 lg:ml-auto w-full max-w-[280px] sm:max-w-sm md:max-w-md mx-auto perspective-[1000px] z-10"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {/* Intense gradient blob specifically for hero image */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-blue-500/20 dark:bg-blue-600/30 blur-[100px] rounded-full z-0 pointer-events-none mix-blend-multiply dark:mix-blend-screen transition-colors duration-500"></div>
          
          <motion.div 
            ref={imgRef}
            style={{ rotateX, rotateY }}
            className="relative overflow-visible rounded-[52px] border border-slate-200 dark:border-white/10 bg-slate-100/50 dark:bg-slate-900/50 p-3 sm:p-4 shadow-2xl dark:shadow-[0_0_50px_rgba(37,99,235,0.25)] backdrop-blur-xl transition-colors duration-300 z-10 w-full"
          >
            <div className="w-full relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-inner cursor-pointer hover:scale-[1.02] transition-transform duration-300 bg-slate-200 dark:bg-slate-800">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImage}
                  src={heroImages[currentImage]}
                  initial={{ opacity: 0, filter: "blur(10px)", x: 20 }}
                  animate={{ opacity: 1, filter: "blur(0px)", x: 0 }}
                  exit={{ opacity: 0, filter: "blur(10px)", x: -20 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  alt={`Profile picture ${currentImage + 1}`}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>
            
            {/* Inner Glow Border Overlay */}
            <div className="absolute inset-0 rounded-[52px] border-2 border-white/40 dark:border-white/10 pointer-events-none mix-blend-overlay"></div>
          </motion.div>

          {/* Floating Badges */}
          <motion.div 
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-12 -left-4 sm:-left-6 lg:-left-10 bg-white/80 dark:bg-slate-800/80 p-3 sm:p-4 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] dark:shadow-[0_0_30px_rgba(0,0,0,0.5)] border border-white/50 dark:border-white/10 flex items-center gap-2 sm:gap-3 backdrop-blur-xl transition-colors duration-300 z-20"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center text-blue-500 text-xl sm:text-2xl shadow-inner">
              <FaReact className="animate-spin-slow" />
            </div>
            <div className="pr-1 sm:pr-2">
              <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">React</p>
              <p className="text-[10px] sm:text-xs font-medium text-slate-500 dark:text-slate-400">Frontend</p>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [10, -10, 10] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-16 -right-2 sm:-right-4 lg:-right-8 bg-white/80 dark:bg-slate-800/80 p-3 sm:p-4 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] dark:shadow-[0_0_30px_rgba(0,0,0,0.5)] border border-white/50 dark:border-white/10 flex items-center gap-2 sm:gap-3 backdrop-blur-xl transition-colors duration-300 z-20"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-green-100 dark:bg-green-500/20 flex items-center justify-center text-green-500 text-xl sm:text-2xl shadow-inner">
              <FaNodeJs />
            </div>
            <div className="pr-1 sm:pr-2">
              <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">Node.js</p>
              <p className="text-[10px] sm:text-xs font-medium text-slate-500 dark:text-slate-400">Backend</p>
            </div>
          </motion.div>

        </motion.div>
      </motion.div>

    </section>
  );
};

export default HeroSection;
