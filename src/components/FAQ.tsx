import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqsData: FAQItem[] = [
  {
    question: 'What is Computer Science and Business Systems (CSBS)?',
    answer: 'CSBS is a specialized engineering curriculum designed in collaboration with Tata Consultancy Services (TCS) to align academic education with software industry demands. It teaches core Computer Science concepts (Data Structures, Algorithms, Databases, Networks, OS) alongside business domains (Financial Management, Marketing Research, Service Science, and Operations Management).',
  },
  {
    question: 'What is your primary programming language stack?',
    answer: 'I am highly proficient in Python and Java for developing core algorithmic solutions, backend logic, and system configurations. On the frontend, I specialize in JavaScript and TypeScript with the React ecosystem and Tailwind CSS styling.',
  },
  {
    question: 'Are you available for summer/fall internships or full-time relocation?',
    answer: 'Yes! I am actively looking for software developer internships and associate engineer roles. I am fully open to relocating to primary technology hubs such as Chennai, Bangalore, Hyderabad, Pune, Mumbai, or Delhi NCR, as well as working in remote-first environments.',
  },
  {
    question: 'What database frameworks are you trained in?',
    answer: 'I have academic training and project experience in relational database design with MySQL and PostgreSQL (using JDBC in Java and SQLite in Python), as well as foundational understanding of non-relational document stores like MongoDB.',
  },
  {
    question: 'How do you handle software problems and challenges?',
    answer: 'I approach programming challenges systematically: dry-running edge cases, drawing logic paths, mapping data structures, and then refining runtime complexity. Solving over 800 problems on Skillrack and 60+ on LeetCode has trained me to recognize algorithm patterns quickly.',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-slate-50 dark:bg-navy-900/40 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            Frequently Asked <span className="bg-gradient-to-r from-purple-accent to-blue-accent bg-clip-text text-transparent">Questions</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-accent to-blue-accent mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 mt-4 text-base">
            Quick insights into my engineering curriculum, programming preferences, and career availability parameters.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 text-left">
          {faqsData.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="glass rounded-2xl border border-slate-200 dark:border-navy-800 overflow-hidden shadow-sm transition-all duration-300"
              >
                {/* Header/Question Trigger */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50/50 dark:hover:bg-navy-900/40 text-left transition-colors focus:outline-none"
                >
                  <div className="flex items-center space-x-3 pr-4">
                    <HelpCircle size={18} className="text-purple-accent flex-shrink-0" />
                    <span className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100">
                      {faq.question}
                    </span>
                  </div>
                  <div className="text-slate-400">
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </button>

                {/* Animated Accordion Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-navy-800/50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
