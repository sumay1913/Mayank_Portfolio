import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code, Award, Briefcase, Clock } from 'lucide-react';

const timelineItems = [
  { year: '2023', title: 'Started B.Tech CSE', desc: 'Enrolled at GL Bajaj Institute of Technology, Greater Noida. Began my journey in Computer Science and Engineering.', icon: GraduationCap, color: '#6EE7FF' },
  { year: '2023', title: 'Learned C & Java', desc: 'Built foundations in data structures and algorithms. Solved beginner-level problems on multiple coding platforms.', icon: Code, color: '#7DD3FC' },
  { year: '2024', title: 'Mastered MERN Stack', desc: 'Deep-dived into React, Node.js, Express, MongoDB. Built full-stack applications including Employee Management System.', icon: Briefcase, color: '#A78BFA' },
  { year: '2024', title: 'Competitive Programming', desc: 'Solved 150+ problems on LeetCode and 150+ on GeeksForGeeks. Strengthened algorithmic thinking and problem-solving.', icon: Award, color: '#6EE7FF' },
  { year: '2025', title: 'AI/ML & Advanced Projects', desc: 'Started building AI-powered applications. Exploring LLM integrations, OpenAI APIs, NLP, and modern AI tooling.', icon: Code, color: '#7DD3FC' },
  { year: '2025', title: 'KalaSetu & Portfolio', desc: 'Built KalaSetu — a cultural heritage platform. Created this premium portfolio to showcase my work and skills.', icon: Briefcase, color: '#A78BFA' },
];

const Timeline = () => (
  <section id="journey" className="py-28 px-4 md:px-8 relative overflow-hidden">
    <div className="max-w-7xl mx-auto mb-16 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center gap-2 text-xs font-medium text-[#7DD3FC] uppercase tracking-[0.2em] mb-5 py-2 px-5 rounded-full"
        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        <Clock className="w-3.5 h-3.5" />
        <span>My Journey</span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="text-3xl md:text-5xl font-bold text-white tracking-tight"
      >
        Growth <span className="text-accent-gradient">Timeline</span>.
      </motion.h2>
    </div>

    <div className="max-w-3xl mx-auto relative">
      {/* Gradient vertical line */}
      <div className="absolute left-8 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px"
        style={{ background: 'linear-gradient(to bottom, rgba(110,231,255,0.3), rgba(167,139,250,0.2), transparent)' }}
      />

      <div className="flex flex-col gap-12">
        {timelineItems.map((item, idx) => {
          const Icon = item.icon;
          const isLeft = idx % 2 === 0;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`relative flex items-start gap-6 md:gap-0 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              {/* Node */}
              <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
                <div className="relative">
                  {/* Glow ring */}
                  <div className="absolute inset-[-4px] rounded-xl blur-sm" style={{ background: `${item.color}20` }} />
                  <div className="relative w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{
                      background: `${item.color}12`,
                      border: `1px solid ${item.color}30`,
                      color: item.color,
                      boxShadow: `0 0 20px ${item.color}15`,
                    }}
                  >
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                </div>
              </div>

              {/* Card */}
              <div className={`ml-20 md:ml-0 ${isLeft ? 'md:w-[44%] md:text-right md:pr-14' : 'md:w-[44%] md:text-left md:pl-14 md:ml-auto'}`}>
                <div className="rounded-2xl p-5 transition-all duration-500"
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    backdropFilter: 'blur(10px)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${item.color}20`;
                    e.currentTarget.style.boxShadow = `0 0 30px ${item.color}10`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] font-mono" style={{ color: item.color }}>{item.year}</span>
                  <h3 className="text-base font-bold text-white mt-1.5 mb-2 tracking-tight">{item.title}</h3>
                  <p className="text-xs text-white/30 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>

    <div className="absolute left-[-10%] top-[30%] w-[30%] h-[30%] bg-[#7DD3FC]/[0.02] rounded-full blur-[120px] pointer-events-none" />
  </section>
);

export default Timeline;
