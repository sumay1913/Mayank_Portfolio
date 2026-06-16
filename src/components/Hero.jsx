import React, { useRef, useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { motion } from 'framer-motion';
import { Eye, Download, MessageSquare, ArrowDown } from 'lucide-react';
import CountUp from './CountUp';
// import { useEffect, useState } from "react";

const floatingSkills = [
  { 
    name: 'React', 
    color: '#6EE7FF', 
    bg: 'rgba(110,231,255,0.05)', 
    border: 'rgba(110,231,255,0.15)', 
    glow: 'rgba(110,231,255,0.08)',
    x: '-12%', 
    y: '8%', 
    delay: 0, 
    duration: 5.2 
  },
  { 
    name: 'Node.js', 
    color: '#34D399', 
    bg: 'rgba(52,211,153,0.05)', 
    border: 'rgba(52,211,153,0.15)', 
    glow: 'rgba(52,211,153,0.08)',
    x: '92%', 
    y: '5%', 
    delay: 0.4, 
    duration: 5.8 
  },
  { 
    name: 'MongoDB', 
    color: '#10B981', 
    bg: 'rgba(16,185,129,0.05)', 
    border: 'rgba(16,185,129,0.15)', 
    glow: 'rgba(16,185,129,0.08)',
    x: '-16%', 
    y: '45%', 
    delay: 0.8, 
    duration: 6.2 
  },
  { 
    name: 'AI / ML', 
    color: '#A78BFA', 
    bg: 'rgba(167,139,250,0.05)', 
    border: 'rgba(167,139,250,0.15)', 
    glow: 'rgba(167,139,250,0.08)',
    x: '94%', 
    y: '46%', 
    delay: 1.2, 
    duration: 5.5 
  },
  { 
    name: 'Full Stack', 
    color: '#7DD3FC', 
    bg: 'rgba(125,211,252,0.05)', 
    border: 'rgba(125,211,252,0.15)', 
    glow: 'rgba(125,211,252,0.08)',
    x: '-8%', 
    y: '80%', 
    delay: 1.6, 
    duration: 6.0 
  },
  { 
    name: 'JavaScript', 
    color: '#FBBF24', 
    bg: 'rgba(251,191,36,0.05)', 
    border: 'rgba(251,191,36,0.15)', 
    glow: 'rgba(251,191,36,0.08)',
    x: '86%', 
    y: '85%', 
    delay: 2.0, 
    duration: 6.5 
  },
];

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

const Hero = () => {
  const roles = [
  "Full Stack Developer",
  "AI Enthusiast",
  "CSE Student",
  "MERN Stack Developer",
  "Problem Solver"
];

const [roleIndex, setRoleIndex] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setRoleIndex((prev) => (prev + 1) % roles.length);
  }, 2500);

  return () => clearInterval(interval);
}, []);
  const portraitRef = useRef(null);
  const showcaseRef = useRef(null);
  const [glowPos, setGlowPos] = useState({ x: 150, y: 180, opacity: 0.4 });

  const handlePortraitMove = (e) => {
    const el = portraitRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    // Deeper 3D hover tilt
    el.style.transform = `perspective(1200px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) scale(1.03)`;
  };

  const handlePortraitLeave = () => {
    const el = portraitRef.current;
    if (el) el.style.transform = 'perspective(1200px) rotateY(0) rotateX(0) scale(1)';
  };

  const handleShowcaseMouseMove = (e) => {
    const el = showcaseRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setGlowPos({ x, y, opacity: 0.85 });
  };

  const handleShowcaseMouseLeave = () => {
    setGlowPos((prev) => ({ ...prev, opacity: 0.4 }));
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 px-4 md:px-8 flex items-center justify-center overflow-hidden"
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center z-10"
      >
        {/* ============ LEFT — Text Content ============ */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-7">
          {/* Status Badge */}
          <motion.div variants={fadeUp} className="flex items-center gap-2.5 w-fit"
            style={{
              background: 'rgba(255,255,255,0.03)',
              backdropFilter: 'blur(30px)',
              WebkitBackdropFilter: 'blur(30px)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '9999px',
              padding: '8px 18px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.05)',
            }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span className="text-[11px] font-medium text-white/70 tracking-wide">Available for Internships & Projects</span>
          </motion.div>

          {/* Name */}
          <div className="space-y-3">
            <motion.p variants={fadeUp} className="text-white/40 text-xs md:text-sm tracking-[0.25em] uppercase font-semibold font-mono">
              Hello, I'm
            </motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight leading-[0.95]">
              <span className="text-white">Mayank</span>
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #6EE7FF 0%, #7DD3FC 40%, #A78BFA 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Rajput
              </span>
            </motion.h1>
           <motion.div variants={fadeUp} className="h-12">
  <AnimatePresence mode="wait">
    <motion.p
      key={roleIndex}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="text-xl md:text-2xl font-semibold text-gray-300"
    >
      {roles[roleIndex]}
    </motion.p>
  </AnimatePresence>
</motion.div>
          </div>

          {/* Bio */}
          <motion.p variants={fadeUp} className="text-sm sm:text-[15px] text-white/40 max-w-xl leading-relaxed">
            I craft scalable, modern web applications that solve real-world problems and deliver
            meaningful digital experiences. Currently pursuing B.Tech in Computer Science at
            GL Bajaj Institute of Technology, Greater Noida.
          </motion.p>

          {/* Stats row with CountUp */}
          <motion.div variants={fadeUp} className="grid grid-cols-3 gap-3 sm:gap-4 max-w-md">
            {[
              { val: 150, suffix: '+', label: 'LeetCode', color: '#6EE7FF', border: 'rgba(110,231,255,0.15)' },
              { val: 100, suffix: '+', label: 'GFG Solved', color: '#A78BFA', border: 'rgba(167,139,250,0.15)' },
              { val: 5, suffix: '+', label: 'Projects', color: '#7DD3FC', border: 'rgba(125,211,252,0.15)' },
            ].map((s) => (
              <div
                key={s.label}
                className="group relative rounded-2xl p-4 transition-all duration-500 cursor-default"
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: `1px solid rgba(255,255,255,0.05)`,
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                }}
                onMouseEnter={(e) => { 
                  e.currentTarget.style.borderColor = s.border; 
                  e.currentTarget.style.boxShadow = `0 8px 30px ${s.border}, inset 0 0 0 1px rgba(255,255,255,0.1)`; 
                }}
                onMouseLeave={(e) => { 
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; 
                  e.currentTarget.style.boxShadow = 'none'; 
                }}
              >
                <span className="text-2xl md:text-3xl font-bold" style={{ color: s.color }}>
                  <CountUp to={s.val} suffix={s.suffix} />
                </span>
                <span className="block text-[9px] text-white/35 uppercase tracking-[0.15em] mt-1.5 font-semibold font-mono">{s.label}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-1">
            <a href="#projects" className="btn-glass-premium group">
              <Eye className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>View Projects</span>
            </a>
            <a href="/Mayank_Rajput_resume.pdf" download className="btn-glass-premium">
              <Download className="w-4 h-4" />
              <span>Resume</span>
            </a>
            <a href="#contact" className="btn-glass-premium">
              <MessageSquare className="w-4 h-4" />
              <span>Contact</span>
            </a>
          </motion.div>
        </div>

        {/* ============ RIGHT — Portrait Showcase ============ */}
        <motion.div 
          variants={fadeUp} 
          className="lg:col-span-5 flex items-center justify-center relative select-none"
          ref={showcaseRef}
          onMouseMove={handleShowcaseMouseMove}
          onMouseLeave={handleShowcaseMouseLeave}
        >
          {/* Mouse-reactive glow layer behind portrait */}
          <motion.div
            className="absolute rounded-full pointer-events-none blur-[90px] z-0"
            animate={{
              x: glowPos.x - 140,
              y: glowPos.y - 140,
              opacity: glowPos.opacity,
            }}
            transition={{ type: 'spring', damping: 30, stiffness: 90 }}
            style={{
              width: 280,
              height: 280,
              background: 'radial-gradient(circle, rgba(110,231,255,0.18) 0%, rgba(167,139,250,0.12) 50%, transparent 100%)',
            }}
          />

         <div
  className="relative w-72 h-[28rem] sm:w-80 sm:h-[32rem] md:w-[24rem] md:h-[36rem] flex items-center justify-center z-10"
>
            {/* Ambient static glows */}
            <div className="absolute inset-[-30%] bg-gradient-to-tr from-[#6EE7FF]/8 via-[#7DD3FC]/5 to-[#A78BFA]/8 rounded-[3rem] blur-[70px] pointer-events-none" />
            <div className="absolute inset-[-10%] bg-gradient-to-b from-[#A78BFA]/5 to-[#6EE7FF]/5 rounded-[3rem] blur-[50px] pointer-events-none animate-pulse-slow" />

            {/* Rotating dashed ring */}
            <div className="absolute inset-[-18px] rounded-[2.8rem] border border-dashed border-white/[0.05] animate-spin-slow pointer-events-none" />
            <div className="absolute inset-[-10px] rounded-[2.4rem] border border-white/[0.03] pointer-events-none" style={{ animation: 'spin 30s linear infinite reverse' }} />

            {/* Portrait frame — 3 nested glass layers with continuous float */}
            <motion.div
              ref={portraitRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity }}
              className="relative w-full h-full rounded-3xl overflow-hidden group transition-transform duration-500 ease-out"
              style={{ 
                transformStyle: 'preserve-3d',
                boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
              }}
            >
              {/* Outer border container */}
              <div className="absolute inset-0 rounded-3xl" style={{ border: '1.5px solid rgba(255,255,255,0.08)', padding: '3px' }}>
                {/* Middle glass depth container */}
                <div className="w-full h-full rounded-[1.35rem]" 
                  style={{ 
                    border: '1px solid rgba(255,255,255,0.12)', 
                    padding: '3px',
                    background: 'rgba(255,255,255,0.01)',
                  }}>
                  {/* Inner image container with gloss reflections */}
                  <div className="w-full h-full rounded-[1.15rem] overflow-hidden relative"
                    style={{ border: '1px solid rgba(255,255,255,0.18)' }}>
                    <img
                      src="./portrait.jpeg"
                      alt="Mayank Rajput"
className="w-full h-full object-cover object-top brightness-90 contrast-110 saturate-90 group-hover:scale-[1.05] transition-transform duration-1000 ease-out"                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80';
                      }}
                    />
                    
                    {/* Cinematic bottom gradient fade */}
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#030303] via-[#030303]/40 to-transparent pointer-events-none" />
                    
                    {/* Hover rim light overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#6EE7FF]/12 via-transparent to-[#A78BFA]/12 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    
                    {/* Heavy glass glare sweep */}
                    <div className="absolute top-0 left-0 right-0 h-1/4 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Minimal name badge */}
              <div className="absolute bottom-5 left-5 right-5 z-10">
                <span className="text-[9px] text-[#6EE7FF] font-mono tracking-[0.25em] uppercase font-bold">Developer</span>
                <h3 className="text-base font-bold text-white tracking-wide mt-0.5">Mayank Rajput</h3>
              </div>
            </motion.div>

            {/* Floating Tech Badges (Glass Capsules) */}
            {floatingSkills.map((skill) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1.0 + skill.delay * 0.4 }}
                className="absolute z-30"
                style={{
                  left: skill.x,
                  top: skill.y,
                }}
              >
                {/* Organic slow floating motion wrapper */}
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{
                    duration: skill.duration,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: skill.delay,
                  }}
                  className="px-4 py-2 rounded-full text-[10px] font-semibold whitespace-nowrap cursor-default transition-all duration-300 relative group"
                  style={{
                    color: skill.color,
                    background: skill.bg,
                    border: `1.5px solid ${skill.border}`,
                    boxShadow: `0 4px 15px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)`,
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = skill.color;
                    e.currentTarget.style.boxShadow = `0 0 20px ${skill.glow}, 0 4px 15px rgba(0,0,0,0.4)`;
                    e.currentTarget.style.transform = 'scale(1.06)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = skill.border;
                    e.currentTarget.style.boxShadow = `0 4px 15px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)`;
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  {skill.name}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-[9px] text-white/20 tracking-[0.3em] uppercase font-mono">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown className="w-4 h-4 text-white/20" />
        </motion.div>
      </motion.div>

      {/* Ambient backgrounds */}
      <div className="absolute bottom-[-15%] left-[-15%] w-[50%] h-[50%] bg-[#6EE7FF]/[0.02] rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[-10%] right-[-15%] w-[45%] h-[45%] bg-[#A78BFA]/[0.02] rounded-full blur-[150px] pointer-events-none" />
    </section>
  );
};

export default Hero;
