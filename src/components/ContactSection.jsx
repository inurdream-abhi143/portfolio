import { useState } from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import { motion } from "framer-motion";

const ContactSection = () => {
  const [status, setStatus] = useState(""); // "", "loading", "success", "error"

  const handleForm = async (e) => {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.target);

    // Web3Forms Access Key from .env
    // This prevents GitHub from blocking the push due to secret scanning
    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      });
      const resData = await res.json();

      if (resData.success) {
        setStatus("success");
        e.target.reset();
        setTimeout(() => setStatus(""), 5000); // Reset status after 5s
      } else {
        setStatus("error");
        setTimeout(() => setStatus(""), 5000);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
      setTimeout(() => setStatus(""), 5000);
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="contact" className="w-full relative transition-colors duration-300">

      {/* Background Ambient Glow specifically for Contact Section */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex justify-center items-center">
        <div className="w-[800px] h-[500px] bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen opacity-50"></div>
      </div>

      <motion.div
        className="flex flex-col items-center text-center mb-16 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <p className="text-blue-600 dark:text-blue-400 font-bold tracking-[0.2em] uppercase text-xs">
            Get In Touch
          </p>
          <div className="bg-blue-600/50 dark:bg-blue-400/50 w-16 h-0.5 rounded-full"></div>
        </div>
        <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white leading-[1.1] transition-colors duration-300">
          Let's Collaborate
        </h2>
        <div className="w-20 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mt-6"></div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 bg-white dark:bg-slate-900/40 rounded-[40px] shadow-2xl dark:shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden border border-slate-200 dark:border-white/10 backdrop-blur-xl transition-colors duration-300 max-w-6xl mx-auto"
      >
        {/* Shine effect across the card */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/50 dark:via-white/20 to-transparent"></div>

        <div className="grid lg:grid-cols-5 h-full">
          {/* Left Side: Contact Info */}
          <div className="lg:col-span-2 bg-slate-50 dark:bg-slate-800/50 p-6 md:p-8 lg:p-12 border-r border-slate-200 dark:border-white/5 flex flex-col justify-between transition-colors duration-300">
            <div className="space-y-6 mb-12">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
                Contact Information
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed transition-colors duration-300">
                I'm always interested in new opportunities, freelance work, and exciting projects. Reach out and let's build something amazing together.
              </p>
            </div>

            <div className="space-y-8">
              {/* Email */}
              <motion.a
                href="mailto:abhishekdhiman2001@gmail.com"
                whileHover={{ x: 5 }}
                className="group flex items-center gap-5 cursor-pointer"
              >
                <div className="w-14 h-14 bg-blue-100 dark:bg-blue-600/10 border border-blue-200 dark:border-blue-500/20 group-hover:border-blue-500/50 group-hover:shadow-[0_0_20px_rgba(37,99,235,0.3)] rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300">
                  <FaEnvelope className="text-blue-600 dark:text-blue-400 text-xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-500 mb-1">
                    Email
                  </p>
                  <p className="font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                    abhishekdhiman2001@gmail.com
                  </p>
                </div>
              </motion.a>

              {/* Phone */}
              <motion.div
                whileHover={{ x: 5 }}
                className="group flex items-center gap-5 cursor-pointer"
              >
                <div className="w-14 h-14 bg-purple-100 dark:bg-purple-600/10 border border-purple-200 dark:border-purple-500/20 group-hover:border-purple-500/50 group-hover:shadow-[0_0_20px_rgba(147,51,234,0.3)] rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300">
                  <FaPhone className="text-purple-600 dark:text-purple-400 text-xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-500 mb-1">
                    Phone
                  </p>
                  <p className="font-semibold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300">
                    +91 98765 43210
                  </p>
                </div>
              </motion.div>

              {/* Location */}
              <motion.div
                whileHover={{ x: 5 }}
                className="group flex items-center gap-5 cursor-pointer"
              >
                <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-600/10 border border-emerald-200 dark:border-emerald-500/20 group-hover:border-emerald-500/50 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300">
                  <FaMapMarkerAlt className="text-emerald-600 dark:text-emerald-400 text-xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-500 mb-1">
                    Location
                  </p>
                  <p className="font-semibold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-300">
                    Mohali, India
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-3 p-6 md:p-8 lg:p-16 bg-white dark:bg-transparent transition-colors duration-300 relative">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 transition-colors duration-300">
              Send me a Message
            </h3>

            <form onSubmit={handleForm} className="space-y-6">
              {/* Web3Forms required subject field */}
              <input type="hidden" name="subject" value="New Submission from Portfolio" />

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2 group">
                  <label htmlFor="firstName" className="text-sm font-semibold text-slate-700 dark:text-slate-300 transition-colors duration-300 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    placeholder="Abhishek"
                    required
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:bg-white dark:focus:bg-slate-900/80 shadow-inner"
                  />
                </div>
                <div className="space-y-2 group">
                  <label htmlFor="lastName" className="text-sm font-semibold text-slate-700 dark:text-slate-300 transition-colors duration-300 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    placeholder="Dhiman"
                    required
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:bg-white dark:focus:bg-slate-900/80 shadow-inner"
                  />
                </div>
              </div>

              <div className="space-y-2 group">
                <label htmlFor="email" className="text-sm font-semibold text-slate-700 dark:text-slate-300 transition-colors duration-300 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="john@example.com"
                  required
                  className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:bg-white dark:focus:bg-slate-900/80 shadow-inner"
                />
              </div>

              <div className="space-y-2 group">
                <label htmlFor="message" className="text-sm font-semibold text-slate-700 dark:text-slate-300 transition-colors duration-300 group-focus-within:text-blue-600 dark:group-focus-within:text-blue-400">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all resize-none text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:bg-white dark:focus:bg-slate-900/80 shadow-inner"
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === "loading"}
                whileHover={{ scale: status === "loading" ? 1 : 1.02 }}
                whileTap={{ scale: status === "loading" ? 1 : 0.98 }}
                className="group relative w-full overflow-hidden bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 shadow-[0_10px_20px_rgba(37,99,235,0.3)] hover:shadow-[0_15px_30px_rgba(37,99,235,0.4)] border border-blue-400/50 flex justify-center items-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === "loading" ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                    <span className="relative z-10">Send Message</span>
                    <FaPaperPlane className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </>
                )}
              </motion.button>

              {/* Status Messages */}
              {status === "success" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center gap-3 text-sm font-semibold">
                  <FaCheckCircle className="text-lg" />
                  Message sent successfully! I'll get back to you soon.
                </motion.div>
              )}
              {status === "error" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 flex items-center gap-3 text-sm font-semibold">
                  <FaExclamationCircle className="text-lg" />
                  Something went wrong. Please try again or use the email link directly.
                </motion.div>
              )}
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactSection;
