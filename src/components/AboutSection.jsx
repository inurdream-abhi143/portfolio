const AboutSection = () => {
  return (
    <section className="w-full">
      <div className="grid lg:grid-cols-2 gap-10 items-start">
        <div className="relative">
          <div className="overflow-hidden rounded-[20px] shadow-[0_45px_90px_rgba(15,23,42,0.12)]">
            <img
              src="/images/about-image.png"
              alt="about/Image"
              className="w-full h-145 object-cover"
            />
          </div>

          <div className="absolute bottom-8 -right-10 w-60 rounded-2xl bg-slate-950/95 p-2 shadow-2xl border border-slate-800/70 backdrop-blur-sm">
            <h1 className="text-4xl font-bold text-blue-400">6+</h1>
            <p className="mt-3 text-xs leading-5 text-slate-300">
              Months of intensive hands-on experience building full-stack
              applications.
            </p>
          </div>
        </div>

        <div className="flex-1 space-y-8">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 w-15 h-0.5"></div>
              <p className="text-sm uppercase text-blue-500 font-semibold tracking-[0.24em]">
                About me
              </p>
            </div>

            <div className="space-y-5">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">
                Passionate about creating seamless digital experiences.
              </h2>
              <p className="text-slate-600 leading-relaxed">
                I am a dedicated MERN Stack Developer with 5–6 months of
                intensive hands-on experience working with React, Next.js,
                Node.js, and MongoDB. My journey in web development is driven by
                a passion for building intuitive, high-performance applications
                that solve real-world problems.
              </p>
              <p className="text-slate-600 leading-relaxed">
                I specialize in frontend development, creating responsive and
                dynamic user interfaces, while also possessing strong
                capabilities in robust API integration and backend architecture.
                I thrive on problem-solving and continuously learning new
                technologies to deliver clean, maintainable code.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="rounded-4xl border border-slate-200/70 bg-white p-6 shadow-xl">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 text-xl">
                💻
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                Frontend Focus
              </h3>
              <p className="mt-3 text-sm text-slate-500">
                Crafting pixel-perfect, responsive UI with React and Tailwind.
              </p>
            </div>

            <div className="rounded-4xl border border-slate-200/70 bg-white p-6 shadow-xl">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 text-xl">
                🔌
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                API Integration
              </h3>
              <p className="mt-3 text-sm text-slate-500">
                Building and consuming robust RESTful APIs with Node/Express.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
