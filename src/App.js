import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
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
        }
        else {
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
    return (_jsx(_Fragment, { children: _jsx(AnimatePresence, { mode: "wait", children: loading ? (_jsx(motion.div, { initial: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.4 }, className: "fixed inset-0 z-100 bg-slate-900 flex flex-col items-center justify-center text-white", children: _jsxs("div", { className: "relative flex flex-col items-center space-y-4", children: [_jsx("div", { className: "w-16 h-16 border-4 border-purple-accent/20 border-t-purple-accent rounded-full animate-spin" }), _jsx(motion.div, { initial: { scale: 0.8, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { duration: 0.5, delay: 0.2 }, className: "absolute inset-0 flex items-center justify-center text-purple-accent font-display font-extrabold text-lg", children: "SP" }), _jsxs("div", { className: "text-center pt-2", children: [_jsx("h2", { className: "text-sm font-bold font-display uppercase tracking-widest text-slate-400", children: "Sadhana P. Portfolio" }), _jsx("p", { className: "text-[10px] text-slate-500 font-semibold uppercase tracking-wider mt-1", children: "Loading Experience Assets..." })] })] }) }, "loader")) : (_jsxs(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.5 }, className: "flex flex-col min-h-screen text-slate-900 bg-slate-50 dark:text-slate-100 dark:bg-navy-950 transition-colors duration-300", children: [_jsx(Navbar, { darkMode: darkMode, setDarkMode: setDarkMode }), _jsxs("main", { className: "flex-1", children: [_jsx(Hero, {}), _jsx(About, {}), _jsx(Skills, {}), _jsx(Projects, {}), _jsx(Certifications, {}), _jsx(Achievements, {}), _jsx(Resume, {}), _jsx(Testimonials, {}), _jsx(FAQ, {}), _jsx(Contact, {})] }), _jsx(Footer, {})] }, "content")) }) }));
}
export default App;
