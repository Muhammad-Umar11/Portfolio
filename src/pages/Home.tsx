import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 to-slate-950 dark:from-slate-950 dark:to-slate-950">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-8 animate-slideUp">
            {/* Avatar Placeholder */}
            <div className="flex justify-center">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center shadow-2xl border-2 border-teal-300/50">
                <span className="text-4xl md:text-5xl font-bold text-slate-950">👨‍💻</span>
              </div>
            </div>

            {/* Name and Title */}
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                <span className="bg-gradient-to-r from-teal-300 via-cyan-300 to-teal-400 bg-clip-text text-transparent">
                  John Developer
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-300 dark:text-slate-300 font-medium">
                Full Stack Developer | React Specialist | Web Enthusiast
              </p>
            </div>

            {/* Bio */}
            <p className="text-lg text-slate-300 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              I craft beautiful, modern web experiences using cutting-edge technologies. Passionate about clean code,
              responsive design, and creating digital solutions that make an impact. Currently exploring serverless
              architecture and AI integration.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Link
                to="/projects"
                className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-teal-500 hover:bg-teal-600 text-slate-950 font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg"
              >
                View My Projects
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-3 rounded-lg border-2 border-teal-400 text-teal-400 hover:bg-teal-500/10 dark:hover:bg-teal-500/20 font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg"
              >
                Get In Touch
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Preview Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Technologies I Work With
            </span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['React', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'Node.js', 'MongoDB', 'Git', 'Vite'].map((tech) => (
              <div
                key={tech}
                className="p-6 rounded-lg bg-slate-900 hover:shadow-lg transition-all hover:scale-105 border border-teal-500/30 hover:border-teal-400"
              >
                <p className="text-center font-semibold text-slate-100">{tech}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: '50+', label: 'Projects Completed' },
              { number: '5+', label: 'Years Experience' },
              { number: '100+', label: 'Happy Clients' },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-6 rounded-lg border border-teal-500/30 bg-slate-800/50 hover:bg-slate-800 transition">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <p className="text-slate-400 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

