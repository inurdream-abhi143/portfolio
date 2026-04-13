const HeroSection = () => {
  return (
    <section className="w-full min-h-screen bg-linear-to-br from-[#eef4fb] to-[#e0e7ff] flex items-center relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* LEFT CONTENT */}
        <div className="space-y-8">
          <div className="inline-flex items-center gap-3 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 shadow-sm border border-slate-200 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Available for work
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight">
              Hi, I'm{" "}
              <span className="block text-blue-600">Abhishek Dhiman</span>
            </h1>
            <p className="text-2xl font-semibold text-slate-700">
              MERN Stack Developer
            </p>
            <p className="max-w-xl text-base leading-8 text-slate-600">
              I build responsive web applications using React, Next.js, and
              Node.js. Focused on clean UI and real-world projects that solve
              complex problems.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <button className="inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-[0_15px_35px_rgba(59,130,246,0.24)] transition-all duration-200 hover:bg-blue-700 hover:shadow-[0_20px_40px_rgba(59,130,246,0.3)] transform hover:scale-105">
              View Projects
            </button>
            <button className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-3 text-sm font-semibold text-slate-700 transition-all duration-200 hover:bg-slate-50 hover:border-slate-400 shadow-sm hover:shadow-md">
              Contact Me →
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex justify-center">
          <div className="absolute -left-10 top-10 h-115 w-107.5 rounded-[56px] bg-linear-to-br from-blue-100/70 to-purple-100/70 blur-3xl"></div>

          <div className="relative overflow-hidden rounded-[52px] border border-slate-200/80 bg-white/95 p-4 shadow-[0_45px_90px_rgba(15,23,42,0.12)] backdrop-blur-sm">
            <img
              src="/images/heroProfile.png"
              alt="profile"
              className="h-130 w-105 rounded-[40px] object-cover"
            />
          </div>

          <div className="absolute top-16 left-0 min-w-47.5 rounded-3xl border border-slate-200 bg-white px-4 py-3 shadow-xl flex items-center gap-3 animate-float backdrop-blur-sm">
            <img
              src="https://cdn-icons-png.flaticon.com/512/1126/1126012.png"
              className="w-6 h-6"
            />
            <div>
              <p className="text-sm font-semibold text-slate-900">React.js</p>
              <p className="text-xs text-slate-500">Frontend</p>
            </div>
          </div>

          <div className="absolute bottom-16 right-0 min-w-47.5 rounded-3xl border border-slate-200 bg-white px-4 py-3 shadow-xl flex items-center gap-3 animate-float backdrop-blur-sm">
            <img
              src="https://cdn-icons-png.flaticon.com/512/919/919825.png"
              className="w-6 h-6"
            />
            <div>
              <p className="text-sm font-semibold text-slate-900">Node.js</p>
              <p className="text-xs text-slate-500">Backend</p>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-32px); }
          }
          .animate-float {
            animation: float 2s ease-in-out infinite;
          }
        `}
      </style>
    </section>
  );
};

export default HeroSection;
