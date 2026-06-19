import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Monitor, Server, Database, Settings, Award } from 'lucide-react';

interface Skill {
  name: string;
  level: number; // 0-100
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    icon: <Code2 className="text-purple-accent" size={22} />,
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
    icon: <Monitor className="text-blue-accent" size={22} />,
    skills: [
      { name: 'HTML & CSS', level: 90 },
      { name: 'React', level: 80 },
      { name: 'Tailwind CSS', level: 85 },
    ],
  },
  {
    title: 'Backend Tech',
    icon: <Server className="text-purple-accent" size={22} />,
    skills: [
      { name: 'Node.js', level: 75 },
      { name: 'Express.js', level: 75 },
    ],
  },
  {
    title: 'Database Environments',
    icon: <Database className="text-blue-accent" size={22} />,
    skills: [
      { name: 'MySQL', level: 85 },
      { name: 'MongoDB', level: 70 },
      { name: 'PostgreSQL', level: 70 },
    ],
  },
  {
    title: 'Tools & Workflows',
    icon: <Settings className="text-purple-accent" size={22} />,
    skills: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'VS Code', level: 90 },
      { name: 'Canva', level: 80 },
    ],
  },
  {
    title: 'Professional Soft Skills',
    icon: <Award className="text-blue-accent" size={22} />,
    skills: [
      { name: 'Communication', level: 90 },
      { name: 'Leadership & Teamwork', level: 85 },
      { name: 'Problem Solving', level: 95 },
      { name: 'Time Management', level: 85 },
    ],
  },
];

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-slate-50 dark:bg-navy-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            Technical & Soft <span className="bg-gradient-to-r from-purple-accent to-blue-accent bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-accent to-blue-accent mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 mt-4 text-base">
            Categorized competence levels across programming, engineering frameworks, tools, and professional soft skills.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: catIndex * 0.05 }}
              className="glass p-6 rounded-2xl border border-slate-200 dark:border-navy-800 shadow-sm flex flex-col justify-between"
            >
              {/* Category Title */}
              <div>
                <div className="flex items-center space-x-3 mb-6 pb-3 border-b border-slate-200/50 dark:border-navy-800/50">
                  <div className="p-2 bg-purple-accent/10 dark:bg-purple-accent/20 rounded-lg">
                    {category.icon}
                  </div>
                  <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>

                {/* Skills layout */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name} className="text-left">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                          {skill.name}
                        </span>
                        <span className="text-xs font-bold text-purple-accent">
                          {skill.level}%
                        </span>
                      </div>
                      
                      {/* Progress Bar Container */}
                      <div className="h-2 w-full bg-slate-200 dark:bg-navy-800 rounded-full overflow-hidden">
                        {/* Animated Progress Bar */}
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut', delay: skillIndex * 0.05 }}
                          className="h-full bg-gradient-to-r from-purple-accent to-blue-accent rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
