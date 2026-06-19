import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { Github, Linkedin } from './CustomIcons';
export const Footer = () => {
    const [showScrollTop, setShowScrollTop] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 400) {
                setShowScrollTop(true);
            }
            else {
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
    const handleLinkClick = (href) => {
        const targetElement = document.querySelector(href);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.getBoundingClientRect().top + window.scrollY - 80,
                behavior: 'smooth',
            });
        }
    };
    return (_jsxs("footer", { className: "relative bg-slate-900 text-slate-400 py-12 border-t border-navy-800 no-print", children: [_jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8 items-center pb-8 border-b border-navy-800", children: [_jsxs("div", { className: "text-left", children: [_jsx("a", { href: "#home", onClick: (e) => { e.preventDefault(); scrollToTop(); }, className: "text-2xl font-bold bg-gradient-to-r from-purple-accent to-blue-accent bg-clip-text text-transparent font-display tracking-tight", children: "Sadhana P." }), _jsx("p", { className: "text-xs text-slate-500 mt-2 max-w-xs leading-relaxed", children: "Engineering high-performance technology systems tailored for enterprise business architectures." })] }), _jsx("div", { className: "flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-semibold", children: ['#home', '#about', '#skills', '#projects', '#certifications', '#resume', '#contact'].map((href) => (_jsx("a", { href: href, onClick: (e) => { e.preventDefault(); handleLinkClick(href); }, className: "hover:text-purple-accent capitalize transition-colors", children: href.substring(1) }, href))) }), _jsxs("div", { className: "flex justify-center md:justify-end space-x-4", children: [_jsx("a", { href: "https://linkedin.com", target: "_blank", rel: "noreferrer", className: "p-2.5 rounded-full bg-navy-950 hover:bg-purple-accent hover:text-white transition-all text-slate-500 border border-navy-850", "aria-label": "LinkedIn", children: _jsx(Linkedin, { size: 16 }) }), _jsx("a", { href: "https://github.com", target: "_blank", rel: "noreferrer", className: "p-2.5 rounded-full bg-navy-950 hover:bg-purple-accent hover:text-white transition-all text-slate-500 border border-navy-850", "aria-label": "GitHub", children: _jsx(Github, { size: 16 }) }), _jsx("a", { href: "mailto:sadhana.p@email.com", className: "p-2.5 rounded-full bg-navy-950 hover:bg-purple-accent hover:text-white transition-all text-slate-500 border border-navy-850", "aria-label": "Email", children: _jsx(Mail, { size: 16 }) })] })] }), _jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-between pt-6 text-[10px] text-slate-500 font-semibold uppercase tracking-wider", children: [_jsx("p", { children: "\u00A9 2026 Sadhana P. All Rights Reserved." }), _jsx("p", { className: "mt-2 sm:mt-0", children: "Designed for Corporate Placement Impact" })] })] }), showScrollTop && (_jsx("button", { onClick: scrollToTop, className: "fixed bottom-6 right-6 p-3 rounded-full bg-purple-accent text-white shadow-lg shadow-purple-accent/20 hover:bg-purple-accent/90 transition-all hover:scale-110 z-40 cursor-pointer", "aria-label": "Back to top", children: _jsx(ArrowUp, { size: 18 }) }))] }));
};
