import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, BookOpen, GraduationCap, User } from 'lucide-react';
import CountUp from './CountUp';

const About = () => {
  const cardRef = useRef(null);

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    const ry = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
    el.style.transform = `perspective(1200px) rotateY(${rx}deg) rotateX(${ry}deg)`;
  };

  const handleLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = 'perspective(1200px) rotateY(0) rotateX(0)';
  };

  const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  };

  return (
    
    <section id="about" className="py-28 px-4 md:px-8 relative overflow-hidden">
      <div
  className="absolute inset-0 opacity-0 pointer-events-none"
  style={{
    backgroundImage: "url('/portrait.jpeg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    filter: "blur(3px)"
  }}
/>

<div className="absolute inset-0 bg-black/70" />
      <div className="relative z-10 max-w-7xl mx-auto mb-16 text-center md:text-left">
        <motion.div {...fadeUp}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#6EE7FF] uppercase tracking-[0.2em] mb-5 py-2 px-5 rounded-full"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <User className="w-3.5 h-3.5" />
          <span>About Me</span>
        </motion.div>
        <motion.h2 {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-white tracking-tight"
        >
          Who I <span className="text-accent-gradient">Am</span>.
        </motion.h2>
      </div>

     <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main About Card */}
        <div className="lg:col-span-8">
          <motion.div
            ref={cardRef}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden transition-all duration-500"
            style={{
              transformStyle: 'preserve-3d',
              background: 'rgba(255,255,255,0.03)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 25px 60px -20px rgba(0,0,0,0.5)',
            }}
          >
            {/* Top gloss */}
            <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none rounded-3xl" />

            {/* Faded portrait watermark */}
            <div className="absolute right-0 top-0 bottom-0 w-full md:w-1/2 opacity[0.01] pointer-events-none overflow-hidden">
              <img src="./portrait.jpeg" alt="" className="w-full h-full object-cover object-top grayscale" onError={(e) => { e.target.style.display = 'none'; }} />
              <div className="absolute inset-0 bg-gradient-to-r from-[#030303] via-[#030303]/80 to-transparent" />
            </div>

            <div className="relative z-10 p-8 sm:p-10 lg:p-12 space-y-7 max-w-2xl">
              <span className="text-[10px] text-[#6EE7FF]/70 uppercase tracking-[0.25em] font-semibold font-mono">Biography</span>

              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
                Computer Science Engineering student passionate about building modern full-stack web and AI architectures.
              </h3>

              <p className="text-[14px] text-white/30 leading-[1.8]">
                I focus on writing clean, scalable software, understanding database optimizations, and integrating artificial intelligence into functional, everyday user workflows. My goal is to build web products that solve immediate real-world requirements with high-performance execution.
              </p>

              {/* Bio Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-7" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                {[
                  { icon: MapPin, label: 'Location', value: 'Greater Noida, India', color: '#6EE7FF' },
                  { icon: Mail, label: 'Email', value: 'mayankrajput3440@gmail.com', color: '#7DD3FC', href: 'mailto:mayankrajput3440@gmail.com' },
                  { icon: GraduationCap, label: 'College', value: 'GL Bajaj Institute', color: '#A78BFA' },
                  { icon: BookOpen, label: 'Degree', value: 'B.Tech CSE (2023-2027)', color: '#7DD3FC' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{
                          background: `${item.color}10`,
                          border: `1px solid ${item.color}25`,
                          color: item.color,
                        }}
                      >
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <div className="text-[9px] text-white/20 uppercase tracking-[0.2em] font-semibold">{item.label}</div>
                        {item.href ? (
                          <a href={item.href} className="text-sm text-white/60 hover:text-[#6EE7FF] transition-colors font-medium">{item.value}</a>
                        ) : (
                          <div className="text-sm text-white/60 font-medium">{item.value}</div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Column */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          {[
            { value: 7.45, label: 'Current CGPA', color: '#6EE7FF', border: 'rgba(110,231,255,0.15)' },
            { value: 150, suffix: '+', label: 'LeetCode Problems', color: '#7DD3FC', border: 'rgba(125,211,252,0.15)' },
            { value: 100, suffix: '+', label: 'GeeksForGeeks Solved', color: '#A78BFA', border: 'rgba(167,139,250,0.15)' },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl p-6 space-y-2 transition-all duration-500 cursor-default flex-1"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.05)',
                backdropFilter: 'blur(10px)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = stat.border;
                e.currentTarget.style.boxShadow = `0 0 40px ${stat.border}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div className="text-3xl font-bold" style={{ color: stat.color }}>
                <CountUp to={stat.value} suffix={stat.suffix || ''} />
              </div>
              <div className="text-[10px] text-white/25 uppercase tracking-[0.15em] font-semibold">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute right-[-10%] top-[20%] w-[35%] h-[35%] bg-[#A78BFA]/[0.02] rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
};

export default About;
