const SkillsSections = () => {
  const SkillsArr = [
    {
      id: 1,
      icon: "⚛️",
      bgColor: "bg-purple-200",
      title: "Frontend",
      skills: ["React.js", "Next.js", "Tailwind CSS", "JavaScript"],
    },
    {
      id: 2,
      icon: "💻",
      bgColor: "bg-blue-200",
      title: "Backend & Database",
      skills: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
    },
    {
      id: 3,
      icon: "🔧",
      bgColor: "bg-slate-200",
      title: "Tools & Other Tech",
      skills: ["Vite", "Vercel", "Render", "Git", "Postman"],
    },
  ];
  return (
    <section className="w-full">
      <div className="flex flex-col gap-6 justify-center items-center text-center mb-16">
        <div className="flex items-center justify-center gap-3">
          <div className="bg-blue-600 w-12 h-0.5"></div>
          <p className="uppercase text-blue-600 font-semibold text-xs tracking-widest">
            Expertise
          </p>
          <div className="bg-blue-600 w-12 h-0.5"></div>
        </div>
        <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight max-w-2xl">
          Technical Arsenal
        </h2>
        <p className="text-slate-600 max-w-xl leading-relaxed">
          The tools and technologies I use to bring ideas to life.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {SkillsArr.map((item, index) => (
          <div
            key={index}
            className="flex flex-col gap-6 w-full bg-white shadow-lg hover:shadow-2xl rounded-4xl px-8 py-8 cursor-pointer transition-all duration-300 border border-slate-200/50"
          >
            <div
              className={`w-14 h-14 flex items-center justify-center rounded-lg text-2xl ${item.bgColor}`}
            >
              {item.icon}
            </div>
            <h3 className="font-bold text-xl text-slate-900 leading-tight">
              {item.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {item.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSections;
