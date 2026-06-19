import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Code, Briefcase, Award, Zap } from 'lucide-react';
import { Linkedin, Github } from './CustomIcons';

interface StatsProps {
  label: string;
  value: string;
  icon: React.ReactNode;
}

const StatCard: React.FC<StatsProps> = ({ label, value, icon }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass p-4 rounded-xl flex items-center space-x-4 border border-slate-200 dark:border-navy-800 shadow-sm"
  >
    <div className="p-3 bg-purple-accent/10 text-purple-accent rounded-lg">
      {icon}
    </div>
    <div>
      <p className="text-2xl font-bold dark:text-slate-100 text-slate-900 font-display">{value}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{label}</p>
    </div>
  </motion.div>
);

export const Hero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [typedText, setTypedText] = useState('');
  const textArray = [
    'Computer Science and Business Systems Student',
    'Full Stack Software Developer',
    'Problem Solver & Algorithm Enthusiast',
  ];
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Typewriter effect
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const handleType = () => {
      const i = loopNum % textArray.length;
      const fullText = textArray[i];

      if (!isDeleting) {
        setTypedText(fullText.substring(0, typedText.length + 1));
        if (typedText === fullText) {
          // Pause at end of text
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setTypedText(fullText.substring(0, typedText.length - 1));
        if (typedText === '') {
          setIsDeleting(false);
          setLoopNum(loopNum + 1);
          setTypingSpeed(100);
          return;
        }
      }

      setTypingSpeed(isDeleting ? 50 : 100);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, loopNum]);

  // Particle Canvas effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
    }> = [];

    const handleResize = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    // Create particles
    const particleCount = 50;
    const colors = ['rgba(139, 92, 246, 0.3)', 'rgba(59, 130, 246, 0.3)', 'rgba(167, 139, 250, 0.2)'];
    
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Update positions
        p.x += p.speedX;
        p.y += p.speedY;

        // Bounce borders
        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
      });

      // Draw lines between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${0.1 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(drawParticles);
    };

    drawParticles();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden bg-grid-pattern"
    >
      {/* Particle Canvas */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 pointer-events-none z-0"
      />

      {/* Decorative Orbs */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-purple-accent/10 dark:bg-purple-accent/5 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-blue-accent/10 dark:bg-blue-accent/5 rounded-full blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 py-12">
        {/* Left column: Text details */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-purple-accent/10 border border-purple-accent/20 text-purple-accent mb-4">
              <Zap size={12} className="fill-current animate-bounce" />
              <span>Seeking Summer/Fall Internships & Associate Software Engineer roles</span>
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display leading-tight tracking-tight">
              Hi, I'm <span className="bg-gradient-to-r from-purple-accent via-purple-light to-blue-accent bg-clip-text text-transparent">Sadhana P</span>
            </h1>
            <div className="h-8 md:h-10 mt-2">
              <h2 className="text-lg md:text-xl font-medium text-slate-600 dark:text-slate-300 typing-cursor inline-block">
                {typedText}
              </h2>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl"
          >
            I am a Computer Science & Business Systems engineering student who thrives at the intersection of business strategy and core software engineering. Passionate about Full Stack Development, robust AI systems, databases, and structured algorithm design. Let's build scalable solutions that generate tangible value.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <button
              onClick={() => handleScrollTo('#projects')}
              className="px-6 py-3 rounded-lg font-medium text-white bg-gradient-to-r from-purple-accent to-blue-accent hover:shadow-lg hover:shadow-purple-accent/20 transition-all flex items-center space-x-2 hover:scale-[1.02]"
            >
              <span>View Projects</span>
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => handleScrollTo('#resume')}
              className="px-6 py-3 rounded-lg font-medium border border-slate-300 dark:border-navy-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-900 transition-all flex items-center space-x-2 hover:scale-[1.02] glass"
            >
              <Download size={16} />
              <span>Resume PDF</span>
            </button>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex space-x-4 pt-4 items-center"
          >
            <span className="text-sm font-semibold text-slate-400 dark:text-slate-500">Connect:</span>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-purple-accent dark:hover:text-purple-accent transition-colors hover:scale-110"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={20} />
            </a>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-purple-accent dark:hover:text-purple-accent transition-colors hover:scale-110"
              aria-label="GitHub Profile"
            >
              <Github size={20} />
            </a>
            <a 
              href="https://leetcode.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 font-bold text-slate-600 dark:text-slate-300 hover:text-purple-accent dark:hover:text-purple-accent transition-colors hover:scale-110 flex items-center"
              aria-label="LeetCode Profile"
            >
              <span className="text-sm font-semibold tracking-tighter">LC</span>
            </a>
            <a 
              href="https://hackerrank.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 font-bold text-slate-600 dark:text-slate-300 hover:text-purple-accent dark:hover:text-purple-accent transition-colors hover:scale-110 flex items-center"
              aria-label="HackerRank Profile"
            >
              <span className="text-sm font-semibold tracking-tighter">HR</span>
            </a>
          </motion.div>
        </div>

        {/* Right column: Graphic placeholder & Stats grid */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
          {/* Main Visual Profile Glass card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass rounded-2xl p-6 border border-slate-200 dark:border-navy-800 text-center relative overflow-hidden"
          >
            {/* Header banner */}
            <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-purple-accent to-blue-accent" />
            
            {/* Avatar placeholder with modern business design */}
            <div className="w-32 h-32 mx-auto mt-4 rounded-full bg-gradient-to-tr from-purple-accent/20 to-blue-accent/20 border-2 border-purple-accent/30 flex items-center justify-center relative overflow-hidden shadow-inner">
              <Code size={48} className="text-purple-accent/60" />
            </div>

            <div className="mt-4">
              <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">Sadhana P</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">B.Tech - Computer Science & Business Systems</p>
              <p className="text-xs text-purple-accent/80 dark:text-purple-accent font-semibold mt-1">First-Class Engineering Aspirant</p>
            </div>

            {/* Recruiter direct hot notice */}
            <div className="mt-6 p-4 rounded-xl bg-purple-accent/5 border border-purple-accent/10 text-left">
              <h4 className="text-sm font-bold text-purple-accent flex items-center space-x-2">
                <Award size={14} />
                <span>Placement Credentials</span>
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                Trained in algorithm development, business architectures, operations research, corporate finance, and database environments. Ready to adapt in dynamic engineering settings.
              </p>
            </div>
          </motion.div>

          {/* Interactive Statistics Grid */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            <StatCard 
              label="Skillrack Problems" 
              value="800+" 
              icon={<Code size={18} />} 
            />
            <StatCard 
              label="LeetCode Problems" 
              value="60+" 
              icon={<Zap size={18} />} 
            />
            <StatCard 
              label="HackerRank Tasks" 
              value="10+" 
              icon={<Briefcase size={18} />} 
            />
            <StatCard 
              label="Professional Certs" 
              value="6+" 
              icon={<Award size={18} />} 
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
