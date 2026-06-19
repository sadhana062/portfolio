import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Github } from './CustomIcons';

interface Project {
  id: number;
  title: string;
  category: 'Python' | 'Java' | 'Web/Other';
  description: string;
  features: string[];
  techStack: string[];
  github: string;
  demo: string;
  gradient: string; // fallback banner CSS gradient
}

const projectsData: Project[] = [
  {
    id: 1,
    title: 'Event Management System',
    category: 'Python',
    description: 'A comprehensive software application designed to streamline planning, ticket booking, scheduling, attendee registrations, notifications, and administrative analytics.',
    features: [
      'Event Scheduling & Timelines',
      'User Registration & Ticketing',
      'Instant Email/SMS Notifications',
      'Analytics Dashboard for Event Planners'
    ],
    techStack: ['Python', 'Tkinter', 'SQLite', 'ReportLab PDF'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    gradient: 'from-purple-600 to-indigo-600',
  },
  {
    id: 2,
    title: 'Online Notice Board System',
    category: 'Java',
    description: 'A robust Java application to replace physical notice boards in schools and offices with digital displays featuring real-time publishing, user administration, and automated updates.',
    features: [
      'Create, Edit, and Archive Digital Notices',
      'Real-Time Viewing panel with category filters',
      'Database Connectivity with secure connection pooling',
      'Multi-level admin authentication'
    ],
    techStack: ['Java', 'JDBC', 'MySQL', 'Java Swing'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    gradient: 'from-blue-600 to-cyan-500',
  },
  {
    id: 3,
    title: 'Clean and Green Technology System',
    category: 'Web/Other',
    description: 'An interactive Waste-to-Energy simulation and dashboard designed to show how urban waste is converted into energy grids, optimizing green energy tracking and reducing landfill footprint.',
    features: [
      'Waste-to-Energy conversion tracking model',
      'Environmental Impact statistics calculator',
      'Sustainable energy optimization charts',
      'Interactive waste management tutorials'
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Chart.js'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    gradient: 'from-emerald-500 to-teal-600',
  },
];

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Python' | 'Java' | 'Web/Other'>('All');

  const filteredProjects = filter === 'All' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 bg-white dark:bg-navy-950/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            Featured <span className="bg-gradient-to-r from-purple-accent to-blue-accent bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-accent to-blue-accent mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 mt-4 text-base">
            Showcase of academic implementations, software systems, and engineering projects demonstrating logic design and programming proficiency.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex justify-center space-x-2 md:space-x-4 mb-12 flex-wrap gap-y-2">
          {(['All', 'Python', 'Java', 'Web/Other'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                filter === cat
                  ? 'bg-purple-accent text-white shadow-lg shadow-purple-accent/25 hover:shadow-purple-accent/35 scale-105'
                  : 'bg-slate-100 dark:bg-navy-900 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-navy-800'
              }`}
            >
              {cat === 'Web/Other' ? 'Web & Sustainability' : cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="glass rounded-2xl overflow-hidden border border-slate-200 dark:border-navy-800 flex flex-col justify-between shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                {/* Mock Screenshot Banner */}
                <div className={`h-48 bg-gradient-to-br ${project.gradient} relative flex items-center justify-center p-6 text-white overflow-hidden`}>
                  {/* Decorative grid pattern */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
                  
                  {/* Banner Content */}
                  <div className="z-10 text-center">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-2xs font-bold uppercase tracking-wider bg-white/20 backdrop-blur-md mb-2">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold font-display leading-tight">{project.title}</h3>
                  </div>

                  {/* Absolute visual elements */}
                  <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none" />
                  <div className="absolute -top-8 -left-8 w-24 h-24 bg-black/10 rounded-full blur-xl pointer-events-none" />
                </div>

                {/* Card Info Body */}
                <div className="p-6 flex-1 flex flex-col justify-between text-left space-y-4">
                  <div className="space-y-3">
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                      {project.description}
                    </p>

                    {/* Features list */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-purple-accent mb-2">Key Modules:</h4>
                      <ul className="space-y-1">
                        {project.features.map((feature, i) => (
                          <li key={i} className="text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-2">
                            <span className="w-1.5 h-1.5 bg-purple-accent/60 rounded-full flex-shrink-0" />
                            <span className="truncate">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-2 pb-4">
                      {project.techStack.map((tech) => (
                        <span 
                          key={tech}
                          className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex items-center space-x-3 pt-3 border-t border-slate-100 dark:border-navy-800">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-navy-800 hover:bg-slate-50 dark:hover:bg-navy-900 transition-colors text-slate-700 dark:text-slate-300"
                      >
                        <Github size={14} />
                        <span>Source Code</span>
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-semibold bg-purple-accent text-white hover:bg-purple-accent/90 transition-colors"
                      >
                        <ExternalLink size={14} />
                        <span>Live Demo</span>
                      </a>
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
