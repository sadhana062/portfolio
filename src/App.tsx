import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Achievements } from './components/Achievements';
import { Resume } from './components/Resume';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    // Initial check for dark mode in localStorage or OS preferences
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) {
      return saved === 'true';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Sync dark class on document element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  // Loading animation delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-100 bg-slate-900 flex flex-col items-center justify-center text-white"
          >
            <div className="relative flex flex-col items-center space-y-4">
              {/* Spinning Ring */}
              <div className="w-16 h-16 border-4 border-purple-accent/20 border-t-purple-accent rounded-full animate-spin" />
              
              {/* Glowing visual initials */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="absolute inset-0 flex items-center justify-center text-purple-accent font-display font-extrabold text-lg"
              >
                SP
              </motion.div>
              
              <div className="text-center pt-2">
                <h2 className="text-sm font-bold font-display uppercase tracking-widest text-slate-400">
                  Sadhana P. Portfolio
                </h2>
                <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider mt-1">
                  Loading Experience Assets...
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col min-h-screen text-slate-900 bg-slate-50 dark:text-slate-100 dark:bg-navy-950 transition-colors duration-300"
          >
            {/* Navigation Header */}
            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

            {/* Core Page Content sections */}
            <main className="flex-1">
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Certifications />
              <Achievements />
              <Resume />
              <Testimonials />
              <FAQ />
              <Contact />
            </main>

            {/* Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
