import React from 'react';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveDemo: string;
  github: string;
}

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description:
        'A full-featured e-commerce platform with product catalog, shopping cart, payment integration, and order management system.',
      image: '🛒',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind CSS'],
      liveDemo: 'https://example.com/ecommerce',
      github: 'https://github.com/yourusername/ecommerce',
    },
    {
      id: 2,
      title: 'Task Management App',
      description:
        'Collaborative task management application with real-time updates, team workspaces, file sharing, and advanced filtering.',
      image: '✓',
      technologies: ['React', 'Firebase', 'Redux', 'Material UI'],
      liveDemo: 'https://example.com/taskapp',
      github: 'https://github.com/yourusername/taskapp',
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description:
        'Beautiful weather app with real-time data, 7-day forecast, location search, and animated weather conditions.',
      image: '⛅',
      technologies: ['React', 'OpenWeather API', 'Chart.js', 'Tailwind CSS'],
      liveDemo: 'https://example.com/weather',
      github: 'https://github.com/yourusername/weather',
    },
    {
      id: 4,
      title: 'Blogging Platform',
      description:
        'Modern blogging platform with markdown support, comments, categories, search functionality, and social sharing.',
      image: '📝',
      technologies: ['React', 'Express.js', 'PostgreSQL', 'Socket.io'],
      liveDemo: 'https://example.com/blog',
      github: 'https://github.com/yourusername/blog',
    },
    {
      id: 5,
      title: 'Analytics Dashboard',
      description:
        'Data visualization dashboard with interactive charts, real-time metrics, and customizable widgets for business intelligence.',
      image: '📊',
      technologies: ['React', 'D3.js', 'TypeScript', 'Recharts'],
      liveDemo: 'https://example.com/analytics',
      github: 'https://github.com/yourusername/analytics',
    },
    {
      id: 6,
      title: 'Social Media App',
      description:
        'Social networking platform with user profiles, posts, likes, comments, direct messaging, and friend connections.',
      image: '👥',
      technologies: ['React', 'Node.js', 'MongoDB', 'WebSocket'],
      liveDemo: 'https://example.com/social',
      github: 'https://github.com/yourusername/social',
    },
  ];

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-slideUp">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            A selection of projects I'm proud of. Each showcasing different technologies and problem-solving approaches.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group rounded-lg overflow-hidden bg-slate-900 border border-teal-500/30 hover:shadow-2xl hover:border-teal-400 transition-all duration-300 hover:scale-105 flex flex-col"
            >
              {/* Project Image/Icon */}
              <div className="h-40 bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <span className="text-6xl">{project.image}</span>
              </div>

              {/* Project Content */}
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-teal-400 transition">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4 flex-grow">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-teal-500/20 border border-teal-400/50 text-teal-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t border-teal-500/20">
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center px-4 py-2 rounded-lg bg-teal-500 hover:bg-teal-600 text-slate-950 font-semibold transition-all text-sm"
                  >
                    Live Demo
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center px-4 py-2 rounded-lg border-2 border-teal-500/50 hover:bg-teal-500/10 text-teal-300 hover:text-teal-400 font-semibold transition-all text-sm"
                  >
                    GitHub
                    <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;

