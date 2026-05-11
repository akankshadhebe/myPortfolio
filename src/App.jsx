export default function Portfolio() {
  const skills = {
    languages: ['Python', 'Java', 'JavaScript'],
    ml: ['TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy'],
    databases: ['MySQL', 'MongoDB', 'Firebase'],
    tools: ['Git', 'GitHub', 'Power BI', 'Tableau', 'Figma'],
    web: ['React', 'Flask', 'HTML', 'CSS'],
  };

  const projects = [
    {
      title: 'DermaScanMe',
      desc: 'AI-powered skin disease prediction model using deep learning.',
      tech: ['Python', 'TensorFlow', 'CNN + LSTM'],
    },
    {
      title: 'Javaris Assistant',
      desc: 'Voice-controlled desktop assistant for automation tasks.',
      tech: ['Python', 'Flask', 'Speech Recognition'],
    },
    {
      title: 'Scribbles',
      desc: 'Productivity app with diary, calendar, timer, and to-do features.',
      tech: ['React', 'Firebase', 'JavaScript'],
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <section className="px-8 md:px-20 py-24 bg-gradient-to-br from-pink-700/20 via-black to-fuchsia-500/10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-pink-300 mb-4 text-sm">
              AI/ML • Data Analytics • Full Stack Development
            </p>

            <h1 className="text-6xl md:text-7xl font-black leading-tight mb-6">
              Akanksha <span className="text-pink-400">Dhebe</span>
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Computer Engineering student passionate about AI, machine learning,
              data analytics, and modern web development.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:akankshadhebe@gmail.com"
                className="bg-pink-500 hover:bg-pink-400 transition px-6 py-3 rounded-2xl font-semibold"
              >
                Contact Me
              </a>

              <a
                href="https://linkedin.com/in/akankshadhebe"
                target="_blank"
                rel="noreferrer"
                className="border border-pink-400 px-6 py-3 rounded-2xl hover:bg-pink-500/10"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="bg-white/5 border border-pink-500/20 rounded-3xl p-8 backdrop-blur-lg shadow-2xl">
            <h2 className="text-3xl font-bold mb-6 text-pink-300">
              Quick Overview
            </h2>

            <div className="space-y-4 text-gray-300">
              <p>Location: Pune, Maharashtra</p>
              <p>B.Tech Computer Engineering</p>
              <p>AI/ML & Data Analytics Enthusiast</p>
              <p>Freelance Developer</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 md:px-20 py-20 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-pink-400">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="bg-white/5 border border-pink-500/20 rounded-3xl p-6"
            >
              <h3 className="text-2xl font-bold capitalize mb-4 text-pink-300">
                {category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {items.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 bg-black border border-pink-500/20 rounded-full text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-8 md:px-20 py-20 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-pink-400">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-white/5 border border-pink-500/20 rounded-3xl p-8 hover:-translate-y-2 transition"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-fuchsia-500 mb-6"></div>

                <h3 className="text-2xl font-bold mb-4 text-pink-300">
                  {project.title}
                </h3>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full border border-pink-500/20 text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-8 md:px-20 py-24 text-center bg-gradient-to-r from-pink-700/10 to-fuchsia-700/10">
        <h2 className="text-5xl font-black mb-6 text-pink-300">
          Let’s Work Together
        </h2>

        <p className="text-gray-300 text-lg max-w-3xl mx-auto mb-10">
          Looking for opportunities in AI/ML, Data Analytics, and Full Stack Development.
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="mailto:akankshadhebe@gmail.com"
            className="bg-pink-500 hover:bg-pink-400 px-8 py-4 rounded-2xl font-semibold transition"
          >
            Email Me
          </a>

          <a
            href="https://github.com/akankshadhebe"
            target="_blank"
            rel="noreferrer"
            className="border border-pink-400 px-8 py-4 rounded-2xl hover:bg-pink-500/10 transition"
          >
            GitHub
          </a>
        </div>
      </section>
    </div>
  );
}
