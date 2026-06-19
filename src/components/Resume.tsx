import React from 'react';
import { Download, Printer, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { Linkedin, Github } from './CustomIcons';
import { motion } from 'framer-motion';

export const Resume: React.FC = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="py-20 bg-slate-50 dark:bg-navy-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 no-print">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            Professional <span className="bg-gradient-to-r from-purple-accent to-blue-accent bg-clip-text text-transparent">Resume</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-accent to-blue-accent mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 mt-4 text-base">
            Review my corporate credentials, academic profile, and download or print my ATS-compliant curriculum vitae.
          </p>
        </div>

        {/* Action Controls for Recruiters */}
        <div className="flex justify-center space-x-4 mb-8 no-print">
          <button
            onClick={handlePrint}
            className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-purple-accent text-white hover:bg-purple-accent/90 transition-colors flex items-center space-x-2 shadow-lg shadow-purple-accent/20 hover:scale-[1.02]"
          >
            <Printer size={16} />
            <span>Print Resume</span>
          </button>
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); handlePrint(); }}
            className="px-5 py-2.5 rounded-lg text-sm font-semibold border border-slate-300 dark:border-navy-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-900 transition-colors flex items-center space-x-2 glass hover:scale-[1.02]"
          >
            <Download size={16} />
            <span>Download PDF</span>
          </a>
        </div>

        {/* The Document Paper Sheet Layout */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl bg-white dark:bg-navy-900 text-slate-800 dark:text-slate-200 shadow-xl rounded-3xl border border-slate-200 dark:border-navy-800 p-8 sm:p-12 text-left relative overflow-hidden"
        >
          {/* Header Colored Ribbon */}
          <div className="absolute top-0 inset-x-0 h-3 bg-gradient-to-r from-purple-accent to-blue-accent" />

          {/* Resume Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-8 border-b border-slate-200 dark:border-navy-800/80 gap-6">
            <div>
              <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white font-display tracking-tight">
                Sadhana P
              </h3>
              <p className="text-purple-accent font-semibold text-sm mt-1 uppercase tracking-wider">
                Computer Science and Business Systems Engineering Student
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-xl leading-relaxed">
                Structured software developer trained in corporate computational architectures, algorithm engineering, operations, and modern database frameworks. Seeking opportunities to innovate in software design.
              </p>
            </div>

            {/* Contact Details Column */}
            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
              <p className="flex items-center space-x-2">
                <Phone size={14} className="text-purple-accent" />
                <span>+91 9994848062</span>
              </p>
              <p className="flex items-center space-x-2">
                <Mail size={14} className="text-purple-accent" />
                <span>sadhana.p2024csbs@sece.ac.in</span>
              </p>
              <p className="flex items-center space-x-2">
                <MapPin size={14} className="text-purple-accent" />
                <span>Coimbatore, Tamil Nadu, India</span>
              </p>
              <div className="flex space-x-3 pt-2">
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-purple-accent transition-colors">
                  <Linkedin size={14} />
                </a>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-purple-accent transition-colors">
                  <Github size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Resume Body Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-8">
            
            {/* Left Column of resume (4/12) */}
            <div className="md:col-span-4 space-y-6">
              
              {/* Education Block */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white border-b-2 border-purple-accent/30 pb-1">
                  Education
                </h4>
                <div className="space-y-4">
                  <div>
                    <h5 className="text-sm font-bold text-slate-800 dark:text-slate-300 leading-tight">
                      B.Tech in CSBS
                    </h5>
                    <p className="text-xs text-slate-500">Engineering Institution</p>
                    <p className="text-2xs text-purple-accent font-semibold">2024 - 2028 (Ongoing)</p>
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-800 dark:text-slate-300 leading-tight">
                      Higher Secondary (HSC)
                    </h5>
                    <p className="text-xs text-slate-500">State Board School</p>
                    <p className="text-2xs text-slate-400">2022 - 2023</p>
                  </div>
                </div>
              </div>

              {/* Core Skill Lists */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white border-b-2 border-purple-accent/30 pb-1">
                  Core Skills
                </h4>
                <div className="space-y-2">
                  {[
                    'Python, C++, Java',
                    'JavaScript, TypeScript',
                    'HTML, CSS, React',
                    'Tailwind CSS',
                    'Node.js, Express.js',
                    'MySQL, SQL, MongoDB',
                    'Git, GitHub, VS Code',
                  ].map((skill) => (
                    <div key={skill} className="flex items-center space-x-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
                      <CheckCircle2 size={12} className="text-purple-accent flex-shrink-0" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Professional Strengths */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white border-b-2 border-purple-accent/30 pb-1">
                  Core Strengths
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {['Problem Solving', 'Leadership', 'Teamwork', 'Agile Mindset', 'Analytical thinking', 'Communication'].map((strength) => (
                    <span 
                      key={strength}
                      className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 border border-slate-200/50 dark:border-navy-800"
                    >
                      {strength}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column of resume (8/12) */}
            <div className="md:col-span-8 space-y-6">
              
              {/* Projects Block */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white border-b-2 border-purple-accent/30 pb-1">
                  Key Software Projects
                </h4>
                
                <div className="space-y-4">
                  {/* Project 1 */}
                  <div>
                    <div className="flex justify-between items-start">
                      <h5 className="text-sm font-bold text-slate-800 dark:text-white font-display">
                        Event Management System
                      </h5>
                      <span className="text-[10px] font-semibold text-purple-accent bg-purple-accent/5 px-2 py-0.5 rounded-full">
                        Python, SQLite
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-normal">
                      Engineered a desk platform to automate registration booking logs, attendee data, scheduling boards, notifications alerts, and database tracking. 
                    </p>
                  </div>

                  {/* Project 2 */}
                  <div>
                    <div className="flex justify-between items-start">
                      <h5 className="text-sm font-bold text-slate-800 dark:text-white font-display">
                        Online Notice Board System
                      </h5>
                      <span className="text-[10px] font-semibold text-purple-accent bg-purple-accent/5 px-2 py-0.5 rounded-full">
                        Java, JDBC, MySQL
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-normal">
                      Developed a digital alternative to bulletin boards using JDBC pipelines. Included multi-level access authentication, real-time publishing panels, and administrative archives.
                    </p>
                  </div>

                  {/* Project 3 */}
                  <div>
                    <div className="flex justify-between items-start">
                      <h5 className="text-sm font-bold text-slate-800 dark:text-white font-display">
                        Clean and Green Waste-to-Energy System
                      </h5>
                      <span className="text-[10px] font-semibold text-purple-accent bg-purple-accent/5 px-2 py-0.5 rounded-full">
                        HTML, CSS, JS
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-normal">
                      Created an interactive simulation web application detailing physical waste recycling pipelines, metric analysis calculators, and energy optimization modules.
                    </p>
                  </div>
                </div>
              </div>

              {/* Achievements Block */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white border-b-2 border-purple-accent/30 pb-1">
                  Key Achievements
                </h4>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                  <li className="flex items-start space-x-2">
                    <span className="text-purple-accent font-bold mt-0.5">•</span>
                    <span><strong>Skillrack Programming</strong>: Solved 800+ logical code challenges.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-purple-accent font-bold mt-0.5">•</span>
                    <span><strong>LeetCode Solving</strong>: Completed 60+ algorithmic matrices tasks.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-purple-accent font-bold mt-0.5">•</span>
                    <span><strong>HackerRank Badges</strong>: Acquired 5-star ratings in SQL and C++.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-purple-accent font-bold mt-0.5">•</span>
                    <span><strong>Fresathon Hackathon</strong>: Final round presentation for web UI implementation.</span>
                  </li>
                </ul>
              </div>

              {/* Certifications Block */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white border-b-2 border-purple-accent/30 pb-1">
                  Verified Certifications
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
                  <div>• C Programming Masterclass (Udemy)</div>
                  <div>• Python Intermediate Core (Udemy)</div>
                  <div>• Introduction to C++ (Udemy)</div>
                  <div>• Data Structures & Algorithms (Great Learning)</div>
                  <div>• Java Programming Foundations (Oracle)</div>
                  <div>• SQL Competency Certificate (HackerRank)</div>
                </div>
              </div>

            </div>

          </div>

          {/* Disclaimer / Date */}
          <div className="mt-12 pt-6 border-t border-slate-200 dark:border-navy-800/80 flex justify-between items-center text-[10px] text-slate-400 uppercase font-semibold">
            <span>Verified Credentials Document</span>
            <span>Date: June 2026</span>
          </div>

        </motion.div>
      </div>
    </section>
  );
};
