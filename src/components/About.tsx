import React from 'react';
import { BookOpen, Shield, Compass, Cpu, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

const strengths = [
  {
    title: 'Analytical Thinker',
    description: 'Specialized in business systems and software engineering to solve algorithmic and logical architectural problems.',
    icon: <Cpu size={20} />,
  },
  {
    title: 'Systematic Developer',
    description: 'Strong foundation in structured database schema, client-server models, and design patterns.',
    icon: <Layers size={20} />,
  },
  {
    title: 'Agile & Collaborative',
    description: 'Active team collaborator, experienced in leadership and communicative roles during academic group projects.',
    icon: <Shield size={20} />,
  },
];

const educationTimeline = [
  {
    year: '2022 - Present',
    degree: 'B.Tech in Computer Science and Business Systems (CSBS)',
    institution: 'Engineering Institution',
    description: 'An industry-designed curriculum bridging software engineering, computer architectures, web systems with business operations, finance, and marketing strategies.',
    status: 'Ongoing',
  },
  {
    year: '2020 - 2022',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'State Board / Schooling',
    description: 'Focused on Computer Science, Mathematics, Physics, and Chemistry. Developed initial programming concepts.',
    status: 'Completed',
  },
  {
    year: '2019 - 2020',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'State Board Schooling',
    description: 'Foundational secondary school curriculum with focus on analytical science and logical mathematics.',
    status: 'Completed',
  },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-navy-950/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            About <span className="bg-gradient-to-r from-purple-accent to-blue-accent bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-accent to-blue-accent mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 mt-4 text-base">
            Bridging technical excellence with business-centric engineering methodologies to construct next-generation software products.
          </p>
        </div>

        {/* Detailed Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Academic Profile and Career Objective */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <h3 className="text-2xl font-bold font-display text-slate-900 dark:text-white flex items-center space-x-2">
              <BookOpen className="text-purple-accent" size={24} />
              <span>Career Objective & Mindset</span>
            </h3>
            
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
              As a **Computer Science and Business Systems (CSBS)** student, I am uniquely trained to understand not only raw software architectures, but also how these engineering implementations impact business metrics like operations, financial scaling, and service design.
            </p>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
              My core objective is to leverage my programming capabilities in **React, TypeScript, Java, and Python** to design secure, highly performant web products. I possess a solid problem-solving mindset forged through solving over **800 problems on Skillrack** and **60+ on LeetCode**, allowing me to build robust, bug-free backends and state-managed frontends.
            </p>

            {/* Core Areas of Interest badges */}
            <div className="pt-2">
              <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2">Core Domains of Focus:</h4>
              <div className="flex flex-wrap gap-2">
                {['Full Stack Engineering', 'Database Systems', 'AI & Data Architectures', 'Business Intelligence', 'Software Design Patterns'].map((domain) => (
                  <span 
                    key={domain}
                    className="px-3 py-1 rounded-md text-xs font-semibold bg-purple-accent/5 dark:bg-purple-accent/10 border border-purple-accent/10 text-purple-accent"
                  >
                    {domain}
                  </span>
                ))}
              </div>
            </div>

            {/* Strengths Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              {strengths.map((strength) => (
                <div 
                  key={strength.title}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-navy-900/50 border border-slate-100 dark:border-navy-900 text-left"
                >
                  <div className="text-purple-accent mb-2">{strength.icon}</div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{strength.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{strength.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Educational Timeline */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <h3 className="text-2xl font-bold font-display text-slate-900 dark:text-white flex items-center space-x-2">
              <Compass className="text-blue-accent" size={24} />
              <span>Educational Journey</span>
            </h3>

            {/* Timeline element */}
            <div className="relative border-l-2 border-slate-200 dark:border-navy-800 ml-4 space-y-8 py-2">
              {educationTimeline.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-6"
                >
                  {/* Timeline dot */}
                  <div className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-white dark:border-navy-950 ${
                    item.status === 'Ongoing' 
                      ? 'bg-purple-accent animate-pulse' 
                      : 'bg-blue-accent'
                  }`} />

                  {/* Date badge */}
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold mb-2 ${
                    item.status === 'Ongoing'
                      ? 'bg-purple-accent/15 text-purple-accent'
                      : 'bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-400'
                  }`}>
                    {item.year}
                  </span>

                  <h4 className="text-lg font-bold text-slate-900 dark:text-white font-display">
                    {item.degree}
                  </h4>
                  <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                    {item.institution}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
