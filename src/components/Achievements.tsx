import React, { useEffect, useState } from 'react';
import { Award, Zap, Code, ShieldCheck, Trophy, Sparkles, BarChart2 } from 'lucide-react';

interface CounterProps {
  end: number;
  duration?: number;
  suffix?: string;
}

const CountUp: React.FC<CounterProps> = ({ end, duration = 1.5, suffix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

const achievementsList = [
  {
    title: 'Fresathon Participation',
    organization: 'Institutional Technical Hackathon',
    description: 'Developed core computational models under tight time constraints, designing responsive interfaces and handling integration APIs.',
    icon: <Trophy className="text-yellow-500" size={24} />,
  },
  {
    title: 'Academic Rank Excellence',
    organization: 'Computer Science and Business Systems Department',
    description: 'Maintained outstanding academic GPA with special distinctions in Data Structures, Database Management, and Business Strategy.',
    icon: <Award className="text-purple-accent" size={24} />,
  },
  {
    title: 'Skillrack Elite Solver',
    organization: 'Skillrack Platform',
    description: 'Successfully resolved 800+ programming problems covering dynamic program arrays, pointer matrices, and object-oriented algorithms.',
    icon: <Code className="text-blue-accent" size={24} />,
  },
];

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-20 bg-white dark:bg-navy-950/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            Honors & <span className="bg-gradient-to-r from-purple-accent to-blue-accent bg-clip-text text-transparent">Achievements</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-accent to-blue-accent mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 mt-4 text-base">
            Quantitative milestones and honors validating logical capability, competitive programming endurance, and academic dedication.
          </p>
        </div>

        {/* Dashboard style Analytics & Counters Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* Dashboard Left Widget: Numbers and Counter Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            
            {/* Skillrack Card */}
            <div className="glass p-6 rounded-2xl border border-slate-200 dark:border-navy-800 text-left flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 text-slate-900 dark:text-white">
                <Code size={80} />
              </div>
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-purple-accent/10 flex items-center justify-center text-purple-accent">
                  <Code size={20} />
                </div>
                <div>
                  <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white font-display">
                    <CountUp end={800} suffix="+" />
                  </h3>
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">
                    Skillrack Solved
                  </p>
                </div>
              </div>
              <p className="text-2xs text-slate-400 dark:text-slate-500 mt-4">
                Structured pointer arithmetic & array logical problems.
              </p>
            </div>

            {/* LeetCode Card */}
            <div className="glass p-6 rounded-2xl border border-slate-200 dark:border-navy-800 text-left flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 text-slate-900 dark:text-white">
                <Zap size={80} />
              </div>
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-500">
                  <Zap size={20} />
                </div>
                <div>
                  <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white font-display">
                    <CountUp end={60} suffix="+" />
                  </h3>
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">
                    LeetCode Solved
                  </p>
                </div>
              </div>
              <p className="text-2xs text-slate-400 dark:text-slate-500 mt-4">
                Arrays, Trees, Matrices, and Dynamic programming tasks.
              </p>
            </div>

            {/* HackerRank Card */}
            <div className="glass p-6 rounded-2xl border border-slate-200 dark:border-navy-800 text-left flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 text-slate-900 dark:text-white">
                <Trophy size={80} />
              </div>
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                  <Trophy size={20} />
                </div>
                <div>
                  <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white font-display">
                    <CountUp end={10} suffix="+" />
                  </h3>
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">
                    HackerRank Badges
                  </p>
                </div>
              </div>
              <p className="text-2xs text-slate-400 dark:text-slate-500 mt-4">
                Certified SQL, Problem Solving, and Algorithms modules.
              </p>
            </div>

            {/* Platform Distribution Chart Mockup */}
            <div className="glass p-6 rounded-2xl border border-slate-200 dark:border-navy-800 sm:col-span-3 text-left">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2 mb-4 font-display">
                <BarChart2 size={16} className="text-purple-accent" />
                <span>Problem Solving Quantitative Analysis</span>
              </h4>
              
              {/* Custom styled progress charts */}
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    <span>Algorithm & Optimization (Skillrack focus)</span>
                    <span>800+ solved (Top Tier)</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 dark:bg-navy-800 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-accent w-11/12 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    <span>Data Structures (LeetCode focus)</span>
                    <span>60+ solved (Active)</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 dark:bg-navy-800 rounded-full overflow-hidden">
                    <div className="h-full bg-yellow-500 w-3/5 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    <span>Database Querying (SQL / HackerRank focus)</span>
                    <span>10+ modules (Certified)</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 dark:bg-navy-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-4/5 rounded-full" />
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Dashboard Right Widget: Milestone list */}
          <div className="lg:col-span-5 glass p-6 rounded-2xl border border-slate-200 dark:border-navy-800 text-left flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white flex items-center space-x-2 mb-6">
                <Sparkles className="text-yellow-500" size={18} />
                <span>Featured Credentials & Events</span>
              </h3>

              <div className="space-y-6">
                {achievementsList.map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="p-2 bg-slate-100 dark:bg-navy-800 rounded-lg flex-shrink-0 text-slate-700 dark:text-slate-300">
                      {item.icon}
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h4>
                      <p className="text-[10px] font-bold text-purple-accent uppercase">
                        {item.organization}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 dark:border-navy-800 flex items-center justify-between text-slate-400 text-2xs">
              <span className="flex items-center space-x-1">
                <ShieldCheck size={12} className="text-emerald-500" />
                <span>Profile Verified</span>
              </span>
              <span>Updated Live</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
