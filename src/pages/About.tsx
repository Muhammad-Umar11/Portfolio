import React from 'react';

const About: React.FC = () => {
  const skills = {
    'Frontend': ['React', 'TypeScript', 'Tailwind CSS', 'Redux', 'React Router', 'Vite'],
    'Backend': ['Node.js', 'Express.js', 'Python', 'MongoDB', 'PostgreSQL', 'REST APIs'],
    'Tools & Others': ['Git', 'Docker', 'CI/CD', 'Firebase', 'AWS', 'GraphQL'],
  };

  const experience = [
    {
      role: 'Senior Full Stack Developer',
      company: 'Tech Innovators Inc.',
      duration: '2022 - Present',
      description: 'Leading the development of scalable web applications and mentoring junior developers.',
    },
    {
      role: 'Full Stack Developer',
      company: 'Digital Solutions Ltd.',
      duration: '2020 - 2022',
      description: 'Built and maintained multiple client projects, focusing on React and Node.js.',
    },
    {
      role: 'Frontend Developer',
      company: 'Web Agency Pro',
      duration: '2019 - 2020',
      description: 'Created responsive and interactive web interfaces for various client projects.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h1>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center mb-16">
            {/* Avatar */}
            <div className="flex justify-center md:col-span-1">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center shadow-2xl border-2 border-teal-300/50">
                <span className="text-6xl">👨‍💻</span>
              </div>
            </div>

            {/* Bio Text */}
            <div className="md:col-span-2 space-y-4">
              <p className="text-lg text-slate-300 leading-relaxed">
                Hi! I'm a passionate full-stack developer with over 5 years of experience building modern web applications.
                I specialize in React and Node.js, with a strong focus on creating beautiful, user-friendly interfaces and
                scalable backend solutions.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or
                sharing knowledge with the developer community. I'm always eager to learn and grow as a developer.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                My mission is to create digital solutions that make a real difference. Let's build something amazing together!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, skillList]) => (
              <div
                key={category}
                className="p-8 bg-slate-800 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-teal-500/30 hover:border-teal-400"
              >
                <h3 className="text-xl font-bold text-slate-50 mb-6">{category}</h3>
                <div className="space-y-3">
                  {skillList.map((skill) => (
                    <div key={skill} className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-teal-400 mr-3"></div>
                      <span className="text-slate-300 font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>

          <div className="space-y-8">
            {experience.map((job, index) => (
              <div
                key={index}
                className="p-6 border-l-4 border-teal-400 bg-slate-900 rounded-lg hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-slate-50">{job.role}</h3>
                    <p className="text-teal-400 font-semibold">{job.company}</p>
                  </div>
                  <span className="text-slate-400 text-sm md:text-right mt-2 md:mt-0">
                    {job.duration}
                  </span>
                </div>
                <p className="text-slate-300">{job.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fun Facts */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-teal-500 to-cyan-600">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Fun Facts</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">☕</div>
              <p className="text-lg">Powered by coffee and curiosity</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">🌎</div>
              <p className="text-lg">Love building global solutions</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">🚀</div>
              <p className="text-lg">Always learning new technologies</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

