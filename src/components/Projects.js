import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Github } from './CustomIcons';
const projectsData = [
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
export const Projects = () => {
    const [filter, setFilter] = useState('All');
    const filteredProjects = filter === 'All'
        ? projectsData
        : projectsData.filter(p => p.category === filter);
    return (_jsx("section", { id: "projects", className: "py-20 bg-white dark:bg-navy-950/20 relative", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center max-w-3xl mx-auto mb-12", children: [_jsxs("h2", { className: "text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight", children: ["Featured ", _jsx("span", { className: "bg-gradient-to-r from-purple-accent to-blue-accent bg-clip-text text-transparent", children: "Projects" })] }), _jsx("div", { className: "h-1 w-20 bg-gradient-to-r from-purple-accent to-blue-accent mx-auto mt-4 rounded-full" }), _jsx("p", { className: "text-slate-500 dark:text-slate-400 mt-4 text-base", children: "Showcase of academic implementations, software systems, and engineering projects demonstrating logic design and programming proficiency." })] }), _jsx("div", { className: "flex justify-center space-x-2 md:space-x-4 mb-12 flex-wrap gap-y-2", children: ['All', 'Python', 'Java', 'Web/Other'].map((cat) => (_jsx("button", { onClick: () => setFilter(cat), className: `px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${filter === cat
                            ? 'bg-purple-accent text-white shadow-lg shadow-purple-accent/25 hover:shadow-purple-accent/35 scale-105'
                            : 'bg-slate-100 dark:bg-navy-900 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-navy-800'}`, children: cat === 'Web/Other' ? 'Web & Sustainability' : cat }, cat))) }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8", children: _jsx(AnimatePresence, { mode: "popLayout", children: filteredProjects.map((project) => (_jsxs(motion.div, { layout: true, initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.9 }, transition: { duration: 0.3 }, className: "glass rounded-2xl overflow-hidden border border-slate-200 dark:border-navy-800 flex flex-col justify-between shadow-sm hover:shadow-lg transition-shadow duration-300", children: [_jsxs("div", { className: `h-48 bg-gradient-to-br ${project.gradient} relative flex items-center justify-center p-6 text-white overflow-hidden`, children: [_jsx("div", { className: "absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" }), _jsxs("div", { className: "z-10 text-center", children: [_jsx("span", { className: "inline-block px-2.5 py-0.5 rounded-full text-2xs font-bold uppercase tracking-wider bg-white/20 backdrop-blur-md mb-2", children: project.category }), _jsx("h3", { className: "text-xl font-bold font-display leading-tight", children: project.title })] }), _jsx("div", { className: "absolute -bottom-8 -right-8 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none" }), _jsx("div", { className: "absolute -top-8 -left-8 w-24 h-24 bg-black/10 rounded-full blur-xl pointer-events-none" })] }), _jsxs("div", { className: "p-6 flex-1 flex flex-col justify-between text-left space-y-4", children: [_jsxs("div", { className: "space-y-3", children: [_jsx("p", { className: "text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium", children: project.description }), _jsxs("div", { children: [_jsx("h4", { className: "text-xs font-bold uppercase tracking-wider text-purple-accent mb-2", children: "Key Modules:" }), _jsx("ul", { className: "space-y-1", children: project.features.map((feature, i) => (_jsxs("li", { className: "text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-2", children: [_jsx("span", { className: "w-1.5 h-1.5 bg-purple-accent/60 rounded-full flex-shrink-0" }), _jsx("span", { className: "truncate", children: feature })] }, i))) })] })] }), _jsxs("div", { children: [_jsx("div", { className: "flex flex-wrap gap-1.5 pt-2 pb-4", children: project.techStack.map((tech) => (_jsx("span", { className: "px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300", children: tech }, tech))) }), _jsxs("div", { className: "flex items-center space-x-3 pt-3 border-t border-slate-100 dark:border-navy-800", children: [_jsxs("a", { href: project.github, target: "_blank", rel: "noreferrer", className: "flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-navy-800 hover:bg-slate-50 dark:hover:bg-navy-900 transition-colors text-slate-700 dark:text-slate-300", children: [_jsx(Github, { size: 14 }), _jsx("span", { children: "Source Code" })] }), _jsxs("a", { href: project.demo, target: "_blank", rel: "noreferrer", className: "flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-semibold bg-purple-accent text-white hover:bg-purple-accent/90 transition-colors", children: [_jsx(ExternalLink, { size: 14 }), _jsx("span", { children: "Live Demo" })] })] })] })] })] }, project.id))) }) })] }) }));
};
