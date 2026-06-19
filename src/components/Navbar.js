import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Resume', href: '#resume' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
];
export const Navbar = ({ darkMode, setDarkMode }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [scrollProgress, setScrollProgress] = useState(0);
    // Track scroll progress and active section
    useEffect(() => {
        const handleScroll = () => {
            // Scroll Progress
            const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
            if (totalScroll > 0) {
                setScrollProgress((window.scrollY / totalScroll) * 100);
            }
            // Active Section Tracking
            const sections = navItems.map((item) => {
                const el = document.querySelector(item.href);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    // Adjust threshold based on screen position
                    return {
                        id: item.href.substring(1),
                        top: rect.top + window.scrollY - 120,
                        bottom: rect.bottom + window.scrollY - 120,
                    };
                }
                return null;
            }).filter(Boolean);
            const scrollPos = window.scrollY;
            const currentSection = sections.find((sec) => scrollPos >= sec.top && scrollPos < sec.bottom);
            if (currentSection) {
                setActiveSection(currentSection.id);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    const toggleMenu = () => setIsOpen(!isOpen);
    const handleLinkClick = (href) => {
        setIsOpen(false);
        const targetElement = document.querySelector(href);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.getBoundingClientRect().top + window.scrollY - 80,
                behavior: 'smooth',
            });
        }
    };
    return (_jsxs("nav", { className: "fixed top-0 left-0 right-0 z-50 glass no-print transition-all duration-300", children: [_jsx("div", { className: "h-1 bg-gradient-to-r from-purple-accent to-blue-accent transition-all duration-100", style: { width: `${scrollProgress}%` } }), _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "flex items-center justify-between h-16", children: [_jsxs("div", { className: "flex-shrink-0 flex items-center", children: [_jsx("a", { href: "#home", onClick: (e) => { e.preventDefault(); handleLinkClick('#home'); }, className: "text-2xl font-bold bg-gradient-to-r from-purple-accent to-blue-accent bg-clip-text text-transparent font-display tracking-tight", children: "Sadhana P." }), _jsx("span", { className: "ml-2 text-xs border border-purple-accent/30 text-purple-accent bg-purple-accent/10 px-2 py-0.5 rounded-full font-medium hidden sm:inline-block", children: "CSBS Student" })] }), _jsxs("div", { className: "hidden lg:flex items-center space-x-1", children: [navItems.map((item) => (_jsx("a", { href: item.href, onClick: (e) => {
                                        e.preventDefault();
                                        handleLinkClick(item.href);
                                    }, className: `px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:text-purple-accent ${activeSection === item.href.substring(1)
                                        ? 'text-purple-accent bg-purple-accent/10 font-semibold'
                                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800'}`, children: item.name }, item.name))), _jsx("button", { onClick: () => setDarkMode(!darkMode), className: "ml-4 p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors", "aria-label": "Toggle Dark Mode", children: darkMode ? _jsx(Sun, { size: 18 }) : _jsx(Moon, { size: 18 }) })] }), _jsxs("div", { className: "flex lg:hidden items-center space-x-2", children: [_jsx("button", { onClick: () => setDarkMode(!darkMode), className: "p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors", "aria-label": "Toggle Dark Mode", children: darkMode ? _jsx(Sun, { size: 18 }) : _jsx(Moon, { size: 18 }) }), _jsx("button", { onClick: toggleMenu, className: "p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors", "aria-label": "Main Menu", children: isOpen ? _jsx(X, { size: 24 }) : _jsx(Menu, { size: 24 }) })] })] }) }), _jsx("div", { className: `lg:hidden fixed inset-y-0 right-0 z-40 w-64 bg-white dark:bg-navy-900 border-l border-slate-200 dark:border-navy-800 shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`, style: { top: '64px' }, children: _jsx("div", { className: "px-2 pt-4 pb-3 space-y-1 sm:px-3 flex flex-col h-full overflow-y-auto", children: navItems.map((item) => (_jsx("a", { href: item.href, onClick: (e) => {
                            e.preventDefault();
                            handleLinkClick(item.href);
                        }, className: `block px-4 py-3 rounded-lg text-base font-medium transition-all ${activeSection === item.href.substring(1)
                            ? 'text-purple-accent bg-purple-accent/10 font-bold'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800'}`, children: item.name }, item.name))) }) })] }));
};
