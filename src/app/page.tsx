export default function Portfolio() {
  const projects = [
    {
      title: "School Management System",
      description:
        "A modern admin dashboard built with Next.js, TypeScript, and Tailwind CSS featuring attendance analytics, charts, student search/filtering, routing, and responsive UI.",
      tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Recharts"],
    },
    {
      title: "NITI Aayog Research Project",
      description:
        "Worked on a government-funded research initiative involving unemployment tracking among educated youth across Goa with data collection and analytical workflows.",
      tech: ["Data Analysis", "Research", "Reporting"],
    },
  ];

  const skills = [
    "React.js",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "JavaScript",
    "HTML/CSS",
    "Git & GitHub",
    "Responsive Design",
    "API Integration",
    "Data Analytics",
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-blue-400 font-medium mb-4">
              Frontend / Full Stack Developer
            </p>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Cassius Colaco
            </h1>

            <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-xl">
              Passionate developer actively building modern web applications
              using React, Next.js, TypeScript, and Tailwind CSS. Interested in
              frontend engineering, cloud-native systems, AI-assisted workflows,
              and creating responsive user experiences.
            </p>

            <div className="flex gap-4 flex-wrap">
              <a
                href="#projects"
                className="bg-blue-500 hover:bg-blue-600 transition px-6 py-3 rounded-2xl font-medium"
              >
                View Projects
              </a>

              <a
                href="https://github.com"
                target="_blank"
                className="border border-slate-700 hover:border-slate-500 transition px-6 py-3 rounded-2xl font-medium"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
            <div className="space-y-6">
              <div>
                <p className="text-slate-400 mb-2">Current Focus</p>
                <h3 className="text-2xl font-semibold">
                  Frontend & Full Stack Development
                </h3>
              </div>

              <div>
                <p className="text-slate-400 mb-2">Tech Stack</p>
                <div className="flex flex-wrap gap-3">
                  {skills.slice(0, 6).map((skill) => (
                    <span
                      key={skill}
                      className="bg-slate-800 px-4 py-2 rounded-xl text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-slate-400 mb-2">Status</p>
                <p className="text-green-400 font-medium">
                  Open to Software Development Opportunities
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold mb-8">Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-center hover:border-blue-500 transition"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-6xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold mb-10">Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 transition"
            >
              <h3 className="text-2xl font-semibold mb-4">{project.title}</h3>

              <p className="text-slate-300 leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="bg-slate-800 text-blue-300 px-3 py-2 rounded-xl text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-bold mb-4">Let’s Connect</h2>

          <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
            Currently looking for frontend and full stack development
            opportunities where I can continue learning, building, and
            contributing to impactful products.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="mailto:cassiuscolaco7@gmail.com"
              className="bg-blue-500 hover:bg-blue-600 transition px-6 py-3 rounded-2xl"
            >
              Email Me
            </a>
           

            <a
              href="https://github.com/cassiuscolaco"
              target="_blank"
              className="border border-slate-700 hover:border-slate-500 transition px-6 py-3 rounded-2xl"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
