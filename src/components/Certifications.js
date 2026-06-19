import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Eye, X, Award as Ribbon, Calendar, ShieldCheck } from 'lucide-react';
const certificationsData = [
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
export const Certifications = () => {
    const [selectedCert, setSelectedCert] = useState(null);
    return (_jsx("section", { id: "certifications", className: "py-20 bg-slate-50 dark:bg-navy-900/40 relative", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center max-w-3xl mx-auto mb-16", children: [_jsxs("h2", { className: "text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight", children: ["Professional ", _jsx("span", { className: "bg-gradient-to-r from-purple-accent to-blue-accent bg-clip-text text-transparent", children: "Certifications" })] }), _jsx("div", { className: "h-1 w-20 bg-gradient-to-r from-purple-accent to-blue-accent mx-auto mt-4 rounded-full" }), _jsx("p", { className: "text-slate-500 dark:text-slate-400 mt-4 text-base", children: "Verified course credentials and skill validations from internationally recognized education providers." })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: certificationsData.map((cert) => (_jsxs(motion.div, { whileHover: { y: -4 }, className: "glass p-5 rounded-2xl border border-slate-200 dark:border-navy-800 shadow-sm flex flex-col justify-between text-left hover:border-purple-accent/30 transition-all duration-300", children: [_jsxs("div", { className: "flex items-start space-x-4", children: [_jsx("div", { className: `w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center text-white ${cert.logoColor} shadow-md`, children: _jsx(Award, { size: 22, className: "animate-pulse" }) }), _jsxs("div", { className: "space-y-1", children: [_jsx("h3", { className: "text-base font-bold font-display text-slate-900 dark:text-white line-clamp-2 leading-snug", children: cert.title }), _jsx("p", { className: "text-xs font-semibold text-slate-500 dark:text-slate-400", children: cert.issuer }), _jsxs("p", { className: "text-2xs text-slate-400 dark:text-slate-500 flex items-center space-x-1", children: [_jsx(Calendar, { size: 10 }), _jsxs("span", { children: ["Issued ", cert.date] })] })] })] }), _jsxs("div", { className: "mt-6 pt-4 border-t border-slate-100 dark:border-navy-900/60 flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase", children: "ID Code" }), _jsxs("p", { className: "text-xs font-mono text-slate-500 dark:text-slate-400 truncate max-w-[150px]", children: [cert.credentialId.substring(0, 15), "..."] })] }), _jsxs("button", { onClick: () => setSelectedCert(cert), className: "px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-purple-accent/10 border border-purple-accent/20 hover:bg-purple-accent hover:text-white transition-all text-purple-accent flex items-center space-x-1", children: [_jsx(Eye, { size: 12 }), _jsx("span", { children: "Preview" })] })] })] }, cert.id))) }), _jsx(AnimatePresence, { children: selectedCert && (_jsx(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm", onClick: () => setSelectedCert(null), children: _jsxs(motion.div, { initial: { scale: 0.9, y: 20 }, animate: { scale: 1, y: 0 }, exit: { scale: 0.9, y: 20 }, transition: { type: 'spring', damping: 25, stiffness: 300 }, className: "bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 rounded-3xl max-w-2xl w-full p-8 relative overflow-hidden shadow-2xl", onClick: (e) => e.stopPropagation(), children: [_jsx("button", { onClick: () => setSelectedCert(null), className: "absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors text-slate-400 hover:text-slate-600 dark:hover:text-slate-200", "aria-label": "Close Preview", children: _jsx(X, { size: 20 }) }), _jsxs("div", { className: "border-4 border-double border-purple-accent/30 dark:border-purple-accent/20 p-6 rounded-2xl relative", children: [_jsx("div", { className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-purple-accent/5 rounded-full blur-2xl pointer-events-none" }), _jsxs("div", { className: "text-center space-y-2", children: [_jsx(Ribbon, { size: 40, className: "text-purple-accent mx-auto" }), _jsx("p", { className: "text-2xs uppercase tracking-widest font-bold text-slate-400 dark:text-slate-500", children: "Certificate of Achievement" }), _jsx("div", { className: "h-[1px] w-24 bg-purple-accent/30 mx-auto" })] }), _jsxs("div", { className: "text-center mt-6 space-y-4", children: [_jsx("p", { className: "text-xs text-slate-500 italic", children: "This is proudly presented to" }), _jsx("h3", { className: "text-2xl font-extrabold text-slate-900 dark:text-white font-display", children: "Sadhana P" }), _jsx("p", { className: "text-xs text-slate-500 leading-relaxed max-w-md mx-auto", children: "for successfully fulfilling all curriculum guidelines, coding assessments, and practical challenges to earn the credential in" }), _jsx("h4", { className: "text-lg font-bold text-purple-accent font-display", children: selectedCert.title }), _jsxs("p", { className: "text-xs font-semibold text-slate-600 dark:text-slate-400", children: ["Issued by ", selectedCert.issuer] })] }), _jsxs("div", { className: "mt-8 pt-6 border-t border-slate-100 dark:border-navy-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-left", children: [_jsxs("div", { className: "space-y-1", children: [_jsx("p", { className: "text-[10px] text-slate-400 font-bold uppercase", children: "Verification Code" }), _jsx("p", { className: "text-xs font-mono text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-navy-950 px-2.5 py-1 rounded border border-slate-200/50 dark:border-navy-800", children: selectedCert.credentialId })] }), _jsxs("div", { className: "flex items-center space-x-2 text-emerald-600 dark:text-emerald-400 text-xs font-semibold", children: [_jsx(ShieldCheck, { size: 16 }), _jsx("span", { children: "Certified Security Status: Active" })] })] })] })] }) })) })] }) }));
};
