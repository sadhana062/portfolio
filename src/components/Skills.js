import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
import { Code2, Monitor, Server, Database, Settings, Award } from 'lucide-react';
const skillCategories = [
    {
        title: 'Programming Languages',
        icon: _jsx(Code2, { className: "text-purple-accent", size: 22 }),
        skills: [
            { name: 'Python', level: 85 },
            { name: 'C++', level: 80 },
            { name: 'Java', level: 85 },
            { name: 'JavaScript', level: 80 },
            { name: 'TypeScript', level: 75 },
        ],
    },
    {
        title: 'Frontend Tech',
        icon: _jsx(Monitor, { className: "text-blue-accent", size: 22 }),
        skills: [
            { name: 'HTML & CSS', level: 90 },
            { name: 'React', level: 80 },
            { name: 'Tailwind CSS', level: 85 },
        ],
    },
    {
        title: 'Backend Tech',
        icon: _jsx(Server, { className: "text-purple-accent", size: 22 }),
        skills: [
            { name: 'Node.js', level: 75 },
            { name: 'Express.js', level: 75 },
        ],
    },
    {
        title: 'Database Environments',
        icon: _jsx(Database, { className: "text-blue-accent", size: 22 }),
        skills: [
            { name: 'MySQL', level: 85 },
            { name: 'MongoDB', level: 70 },
            { name: 'PostgreSQL', level: 70 },
        ],
    },
    {
        title: 'Tools & Workflows',
        icon: _jsx(Settings, { className: "text-purple-accent", size: 22 }),
        skills: [
            { name: 'Git & GitHub', level: 85 },
            { name: 'VS Code', level: 90 },
            { name: 'Canva', level: 80 },
        ],
    },
    {
        title: 'Professional Soft Skills',
        icon: _jsx(Award, { className: "text-blue-accent", size: 22 }),
        skills: [
            { name: 'Communication', level: 90 },
            { name: 'Leadership & Teamwork', level: 85 },
            { name: 'Problem Solving', level: 95 },
            { name: 'Time Management', level: 85 },
        ],
    },
];
export const Skills = () => {
    return (_jsx("section", { id: "skills", className: "py-20 bg-slate-50 dark:bg-navy-900/40 relative", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center max-w-3xl mx-auto mb-16", children: [_jsxs("h2", { className: "text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight", children: ["Technical & Soft ", _jsx("span", { className: "bg-gradient-to-r from-purple-accent to-blue-accent bg-clip-text text-transparent", children: "Skills" })] }), _jsx("div", { className: "h-1 w-20 bg-gradient-to-r from-purple-accent to-blue-accent mx-auto mt-4 rounded-full" }), _jsx("p", { className: "text-slate-500 dark:text-slate-400 mt-4 text-base", children: "Categorized competence levels across programming, engineering frameworks, tools, and professional soft skills." })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8", children: skillCategories.map((category, catIndex) => (_jsx(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-50px' }, transition: { delay: catIndex * 0.05 }, className: "glass p-6 rounded-2xl border border-slate-200 dark:border-navy-800 shadow-sm flex flex-col justify-between", children: _jsxs("div", { children: [_jsxs("div", { className: "flex items-center space-x-3 mb-6 pb-3 border-b border-slate-200/50 dark:border-navy-800/50", children: [_jsx("div", { className: "p-2 bg-purple-accent/10 dark:bg-purple-accent/20 rounded-lg", children: category.icon }), _jsx("h3", { className: "text-lg font-bold font-display text-slate-900 dark:text-white", children: category.title })] }), _jsx("div", { className: "space-y-4", children: category.skills.map((skill, skillIndex) => (_jsxs("div", { className: "text-left", children: [_jsxs("div", { className: "flex justify-between items-center mb-1", children: [_jsx("span", { className: "text-sm font-semibold text-slate-700 dark:text-slate-300", children: skill.name }), _jsxs("span", { className: "text-xs font-bold text-purple-accent", children: [skill.level, "%"] })] }), _jsx("div", { className: "h-2 w-full bg-slate-200 dark:bg-navy-800 rounded-full overflow-hidden", children: _jsx(motion.div, { initial: { width: 0 }, whileInView: { width: `${skill.level}%` }, viewport: { once: true }, transition: { duration: 1, ease: 'easeOut', delay: skillIndex * 0.05 }, className: "h-full bg-gradient-to-r from-purple-accent to-blue-accent rounded-full" }) })] }, skill.name))) })] }) }, category.title))) })] }) }));
};
