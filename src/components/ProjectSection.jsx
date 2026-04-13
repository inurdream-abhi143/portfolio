const ProjectSection = () => {
  const featuredProject = [
    {
      id: 1,
      image: "/images/project1.png",
      title: "BlogiFy",
      description:
        "A modern blogging platform built with MERN stack featuring user authentication, rich text editing, and real-time comments.",
      techStack: ["React", "Node.js", "MongoDB", "Express"],
      gitLink: "https://github.com",
      liveLink: "https://blogify-demo.vercel.app",
    },
    {
      id: 2,
      image: "/images/project2.png",
      title: "E-Commerce Dashboard",
      description:
        "A comprehensive admin dashboard for e-commerce management with analytics, inventory tracking, and order management.",
      techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
      gitLink: "https://github.com",
      liveLink: "https://ecommerce-admin.vercel.app",
    },
  ];
  return (
    <section className="w-full">
      <div className="mb-12">
        <div className="flex items-center mb-6">
          <div className="bg-blue-600 w-15 h-0.5"></div>
          <p className="px-3 uppercase text-blue-500 font-semibold text-xs tracking-wider">
            Projects
          </p>
        </div>
        <h2 className="text-4xl font-bold text-slate-900 leading-tight">
          Featured Projects
        </h2>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        {featuredProject.map((project) => (
          <div
            key={project.id}
            className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-slate-200/50"
          >
            <div className="aspect-video bg-linear-to-br from-slate-100 to-slate-200 flex items-center justify-center">
              <span className="text-slate-400 text-sm">Project Image</span>
            </div>
            <div className="p-8 space-y-4">
              <h3 className="text-xl font-bold text-slate-900">
                {project.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {project.description}
              </p>
              <div>
                <p className="text-slate-500 font-semibold text-sm mb-3 uppercase tracking-wide">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-12 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium flex items-center justify-center transition-colors"
                >
                  Live Demo
                </a>
                <a
                  href={project.gitLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-12 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-xl font-medium flex items-center justify-center transition-colors"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectSection;
