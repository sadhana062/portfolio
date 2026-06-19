import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, MessageSquare } from 'lucide-react';

interface Testimonial {
  id: number;
  text: string;
  author: string;
  role: string;
  org: string;
  avatarInitials: string;
}

const testimonialsData: Testimonial[] = [
  {
    id: 1,
    text: "Sadhana demonstrates an exceptional ability to link computer science methodologies with structural business analytics. Her problem-solving speed and systematic documentation in core projects like the Online Notice Board indicate a top-tier software engineering mind.",
    author: "Dr. A. Rajesh",
    role: "Senior Professor & Department Advisor",
    org: "Computer Science Department",
    avatarInitials: "AR",
  },
  {
    id: 2,
    text: "During the Fresathon Hackathon, Sadhana was the cornerstone of our backend design. Her command over programming data structures and quick debugging in Python enabled us to deploy our ticketing system modules successfully ahead of the submission window.",
    author: "Karthik Raja",
    role: "Hackathon Team Captain & Peer Engineer",
    org: "Tech Innovation League",
    avatarInitials: "KR",
  },
  {
    id: 3,
    text: "Sadhana's focus on database architectures during the development of our SQL modules was remarkable. She designs clean schemas and writes highly optimized query procedures. She will be an asset to any software product development firm.",
    author: "M. Janani",
    role: "Database Elective Lead & Mentor",
    org: "Advanced Systems Laboratory",
    avatarInitials: "MJ",
  },
];

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const current = testimonialsData[currentIndex];

  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-navy-950/20 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            Academic & Peer <span className="bg-gradient-to-r from-purple-accent to-blue-accent bg-clip-text text-transparent">Endorsements</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-accent to-blue-accent mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 mt-4 text-base">
            Feedback and references from professors, hackathon teammates, and course mentors.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative glass p-8 sm:p-12 rounded-3xl border border-slate-200 dark:border-navy-800 shadow-lg text-left flex flex-col justify-between min-h-[300px]">
          
          {/* Quote Mark */}
          <div className="absolute top-6 right-8 text-purple-accent/10 dark:text-purple-accent/5 pointer-events-none">
            <Quote size={120} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="text-purple-accent">
                <MessageSquare size={32} className="fill-current/10" />
              </div>

              {/* Text */}
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 italic leading-relaxed">
                "{current.text}"
              </p>

              {/* Author details */}
              <div className="flex items-center space-x-4 pt-4 border-t border-slate-100 dark:border-navy-800/80">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-accent to-blue-accent flex items-center justify-center text-white font-bold text-sm shadow-md">
                  {current.avatarInitials}
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {current.author}
                  </h4>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {current.role} • <span className="text-purple-accent">{current.org}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls Footer */}
          <div className="flex items-center justify-end space-x-3 mt-8 pt-4 border-t border-slate-100 dark:border-navy-850 no-print">
            
            {/* Index indicator */}
            <div className="flex space-x-1.5 mr-auto">
              {testimonialsData.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    currentIndex === i ? 'bg-purple-accent w-6' : 'bg-slate-200 dark:bg-navy-800'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            {/* Nav Arrows */}
            <button
              onClick={prevSlide}
              className="p-2 rounded-full border border-slate-200 dark:border-navy-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-900 transition-colors"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={nextSlide}
              className="p-2 rounded-full border border-slate-200 dark:border-navy-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-900 transition-colors"
              aria-label="Next Testimonial"
            >
              <ChevronRight size={16} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
