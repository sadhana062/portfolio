import React, { useEffect, useState } from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { Github, Linkedin } from './CustomIcons';

export const Footer: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleLinkClick = (href: string) => {
    const targetElement = document.querySelector(href);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="relative bg-slate-900 text-slate-400 py-12 border-t border-navy-800 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center pb-8 border-b border-navy-800">
          {/* Logo & Headline */}
          <div className="text-left">
            <a 
              href="#home" 
              onClick={(e) => { e.preventDefault(); scrollToTop(); }}
              className="text-2xl font-bold bg-gradient-to-r from-purple-accent to-blue-accent bg-clip-text text-transparent font-display tracking-tight"
            >
              Sadhana P.
            </a>
            <p className="text-xs text-slate-500 mt-2 max-w-xs leading-relaxed">
              Engineering high-performance technology systems tailored for enterprise business architectures.
            </p>
          </div>

          {/* Quick Links Menu */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-semibold">
            {['#home', '#about', '#skills', '#projects', '#certifications', '#resume', '#contact'].map((href) => (
              <a
                key={href}
                href={href}
                onClick={(e) => { e.preventDefault(); handleLinkClick(href); }}
                className="hover:text-purple-accent capitalize transition-colors"
              >
                {href.substring(1)}
              </a>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex justify-center md:justify-end space-x-4">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full bg-navy-950 hover:bg-purple-accent hover:text-white transition-all text-slate-500 border border-navy-850"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full bg-navy-950 hover:bg-purple-accent hover:text-white transition-all text-slate-500 border border-navy-850"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href="mailto:sadhana.p@email.com"
              className="p-2.5 rounded-full bg-navy-950 hover:bg-purple-accent hover:text-white transition-all text-slate-500 border border-navy-850"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        {/* Bottom footer copyright details */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
          <p>© 2026 Sadhana P. All Rights Reserved.</p>
          <p className="mt-2 sm:mt-0">Designed for Corporate Placement Impact</p>
        </div>

      </div>

      {/* Floating Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 rounded-full bg-purple-accent text-white shadow-lg shadow-purple-accent/20 hover:bg-purple-accent/90 transition-all hover:scale-110 z-40 cursor-pointer"
          aria-label="Back to top"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </footer>
  );
};
