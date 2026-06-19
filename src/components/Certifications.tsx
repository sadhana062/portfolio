import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Eye, X, Award as Ribbon, Calendar, ShieldCheck } from 'lucide-react';

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  logoColor: string; // Tailwinds colors
}

const certificationsData: Certificate[] = [
  {
    id: 1,
    title: 'C Programming Masterclass',
    issuer: 'Udemy',
    date: 'Dec 2023',
    credentialId: 'UC-78bb51d9-5e04-4c2c-bf77-22f8a42b109e',
    logoColor: 'bg-red-500',
  },
  {
    id: 2,
    title: 'Python Intermediate Core',
    issuer: 'Udemy',
    date: 'Feb 2024',
    credentialId: 'UC-90e87d12-1f41-4770-b778-00569720dcd1',
    logoColor: 'bg-blue-500',
  },
  {
    id: 3,
    title: 'Introduction to C++ Programming',
    issuer: 'Udemy',
    date: 'Nov 2023',
    credentialId: 'UC-11f81f18-2e06-444b-bd22-817a3a5b6f3c',
    logoColor: 'bg-sky-600',
  },
  {
    id: 4,
    title: 'Data Structures and Algorithms',
    issuer: 'Great Learning',
    date: 'Jan 2024',
    credentialId: 'GL-DSA-98831',
    logoColor: 'bg-emerald-600',
  },
  {
    id: 5,
    title: 'Java Programming Foundations',
    issuer: 'Oracle',
    date: 'Mar 2024',
    credentialId: 'OR-JV-39201',
    logoColor: 'bg-orange-600',
  },
  {
    id: 6,
    title: 'SQL Competency Certificate',
    issuer: 'HackerRank',
    date: 'Jan 2024',
    credentialId: 'HR-SQL-8920E1',
    logoColor: 'bg-green-600',
  },
];

export const Certifications: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <section id="certifications" className="py-20 bg-slate-50 dark:bg-navy-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            Professional <span className="bg-gradient-to-r from-purple-accent to-blue-accent bg-clip-text text-transparent">Certifications</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-accent to-blue-accent mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 mt-4 text-base">
            Verified course credentials and skill validations from internationally recognized education providers.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsData.map((cert) => (
            <motion.div
              whileHover={{ y: -4 }}
              key={cert.id}
              className="glass p-5 rounded-2xl border border-slate-200 dark:border-navy-800 shadow-sm flex flex-col justify-between text-left hover:border-purple-accent/30 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                {/* Visual Icon Badge */}
                <div className={`w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center text-white ${cert.logoColor} shadow-md`}>
                  <Award size={22} className="animate-pulse" />
                </div>
                
                <div className="space-y-1">
                  <h3 className="text-base font-bold font-display text-slate-900 dark:text-white line-clamp-2 leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {cert.issuer}
                  </p>
                  <p className="text-2xs text-slate-400 dark:text-slate-500 flex items-center space-x-1">
                    <Calendar size={10} />
                    <span>Issued {cert.date}</span>
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-navy-900/60 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase">ID Code</p>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate max-w-[150px]">
                    {cert.credentialId.substring(0, 15)}...
                  </p>
                </div>

                <button
                  onClick={() => setSelectedCert(cert)}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-purple-accent/10 border border-purple-accent/20 hover:bg-purple-accent hover:text-white transition-all text-purple-accent flex items-center space-x-1"
                >
                  <Eye size={12} />
                  <span>Preview</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Verification Preview Modal */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
              onClick={() => setSelectedCert(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 rounded-3xl max-w-2xl w-full p-8 relative overflow-hidden shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  aria-label="Close Preview"
                >
                  <X size={20} />
                </button>

                {/* Decorative border layout of Certificate */}
                <div className="border-4 border-double border-purple-accent/30 dark:border-purple-accent/20 p-6 rounded-2xl relative">
                  
                  {/* Subtle watermarks */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-purple-accent/5 rounded-full blur-2xl pointer-events-none" />

                  {/* Header */}
                  <div className="text-center space-y-2">
                    <Ribbon size={40} className="text-purple-accent mx-auto" />
                    <p className="text-2xs uppercase tracking-widest font-bold text-slate-400 dark:text-slate-500">
                      Certificate of Achievement
                    </p>
                    <div className="h-[1px] w-24 bg-purple-accent/30 mx-auto" />
                  </div>

                  {/* Main certificate context */}
                  <div className="text-center mt-6 space-y-4">
                    <p className="text-xs text-slate-500 italic">This is proudly presented to</p>
                    <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white font-display">
                      Sadhana P
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
                      for successfully fulfilling all curriculum guidelines, coding assessments, and practical challenges to earn the credential in
                    </p>
                    <h4 className="text-lg font-bold text-purple-accent font-display">
                      {selectedCert.title}
                    </h4>
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      Issued by {selectedCert.issuer}
                    </p>
                  </div>

                  {/* Verification footer */}
                  <div className="mt-8 pt-6 border-t border-slate-100 dark:border-navy-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
                    <div className="space-y-1">
                      <p className="text-[10px] text-slate-400 font-bold uppercase">Verification Code</p>
                      <p className="text-xs font-mono text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-navy-950 px-2.5 py-1 rounded border border-slate-200/50 dark:border-navy-800">
                        {selectedCert.credentialId}
                      </p>
                    </div>

                    <div className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                      <ShieldCheck size={16} />
                      <span>Certified Security Status: Active</span>
                    </div>
                  </div>

                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
