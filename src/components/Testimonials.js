import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, MessageSquare } from 'lucide-react';
const testimonialsData = [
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
export const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const prevSlide = () => {
        setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
    };
    const nextSlide = () => {
        setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
    };
    const current = testimonialsData[currentIndex];
    return (_jsx("section", { id: "testimonials", className: "py-20 bg-white dark:bg-navy-950/20 relative overflow-hidden", children: _jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10", children: [_jsxs("div", { className: "text-center max-w-3xl mx-auto mb-12", children: [_jsxs("h2", { className: "text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight", children: ["Academic & Peer ", _jsx("span", { className: "bg-gradient-to-r from-purple-accent to-blue-accent bg-clip-text text-transparent", children: "Endorsements" })] }), _jsx("div", { className: "h-1 w-20 bg-gradient-to-r from-purple-accent to-blue-accent mx-auto mt-4 rounded-full" }), _jsx("p", { className: "text-slate-500 dark:text-slate-400 mt-4 text-base", children: "Feedback and references from professors, hackathon teammates, and course mentors." })] }), _jsxs("div", { className: "relative glass p-8 sm:p-12 rounded-3xl border border-slate-200 dark:border-navy-800 shadow-lg text-left flex flex-col justify-between min-h-[300px]", children: [_jsx("div", { className: "absolute top-6 right-8 text-purple-accent/10 dark:text-purple-accent/5 pointer-events-none", children: _jsx(Quote, { size: 120 }) }), _jsx(AnimatePresence, { mode: "wait", children: _jsxs(motion.div, { initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -20 }, transition: { duration: 0.3 }, className: "space-y-6", children: [_jsx("div", { className: "text-purple-accent", children: _jsx(MessageSquare, { size: 32, className: "fill-current/10" }) }), _jsxs("p", { className: "text-base sm:text-lg text-slate-700 dark:text-slate-300 italic leading-relaxed", children: ["\"", current.text, "\""] }), _jsxs("div", { className: "flex items-center space-x-4 pt-4 border-t border-slate-100 dark:border-navy-800/80", children: [_jsx("div", { className: "w-12 h-12 rounded-full bg-gradient-to-tr from-purple-accent to-blue-accent flex items-center justify-center text-white font-bold text-sm shadow-md", children: current.avatarInitials }), _jsxs("div", { children: [_jsx("h4", { className: "text-sm sm:text-base font-bold text-slate-900 dark:text-white", children: current.author }), _jsxs("p", { className: "text-xs font-semibold text-slate-500 dark:text-slate-400", children: [current.role, " \u2022 ", _jsx("span", { className: "text-purple-accent", children: current.org })] })] })] })] }, currentIndex) }), _jsxs("div", { className: "flex items-center justify-end space-x-3 mt-8 pt-4 border-t border-slate-100 dark:border-navy-850 no-print", children: [_jsx("div", { className: "flex space-x-1.5 mr-auto", children: testimonialsData.map((_, i) => (_jsx("button", { onClick: () => setCurrentIndex(i), className: `w-2.5 h-2.5 rounded-full transition-all ${currentIndex === i ? 'bg-purple-accent w-6' : 'bg-slate-200 dark:bg-navy-800'}`, "aria-label": `Go to slide ${i + 1}` }, i))) }), _jsx("button", { onClick: prevSlide, className: "p-2 rounded-full border border-slate-200 dark:border-navy-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-900 transition-colors", "aria-label": "Previous Testimonial", children: _jsx(ChevronLeft, { size: 16 }) }), _jsx("button", { onClick: nextSlide, className: "p-2 rounded-full border border-slate-200 dark:border-navy-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-900 transition-colors", "aria-label": "Next Testimonial", children: _jsx(ChevronRight, { size: 16 }) })] })] })] }) }));
};
