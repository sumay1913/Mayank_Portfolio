import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, FolderGit2, ArrowUpRight } from 'lucide-react';
import kalasetuImg from "../assets/kalasetu.png.png";
import realEstateImg from "../assets/real-estate.png.png.png";
import chatbotImg from "../assets/chatbot.png";

const projectsData = [
  {
    title: 'KalaSetu',
    tagline: 'Curated Luxury Art Marketplace',
    description: 'Full-featured marketplace connecting artisans with global buyers. Features product catalogs, real-time chat, seller dashboards, and responsive UI to preserve Indian art and handicrafts.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
    github: 'https://github.com/sumay1913/kalasetu-marketplace',
    demo: 'https://kalasetu-marketplace.vercel.app/',
    image: kalasetuImg,
    featured: true,
  },
  {
    title: 'Luxury Living',
    tagline: 'Your Gateway to Premium Properties',
    description: 'AI-powered parsing engine that evaluates resumes against job descriptions, extracts structured data, generates keyword analysis, and provides personalized improvement suggestions.',
    tech: [
  "React",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Tailwind CSS",
  "JWT",
  "Cloudinary"
],
    github: 'https://github.com/sumay1913/luxury-real-estate-frontend',
    demo: 'https://luxury-real-estate-frontend.vercel.app/',
   image: realEstateImg,
     featured: true,
  },
  {
    title: 'GL Bajaj Support Assistant',
    tagline: 'AI-Powered College Support Chatbot',
    description: 'Interactive platform for mock interviews with AI-generated questions, real-time feedback on responses, speech analysis via WebRTC, and personalized improvement roadmaps.',
    tech: ['Botpress', 'AI', 'JavaScript', 'Web Chat'],
    github: 'https://github.com/sumay1913',
    demo: 'https://cdn.botpress.cloud/webchat/v3.6/shareable.html?configUrl=https://files.bpcontent.cloud/2026/04/09/18/20260409180114-KATBMR9N.json',
  image: chatbotImg,
      featured: false,
  },
  {
    title: 'Code Review Assistant',
    tagline: 'Automated Code Quality & Review Tool',
    description: 'Intelligent tool that performs AST-based code analysis, identifies bugs and anti-patterns, suggests optimizations, and integrates with GitHub for seamless PR reviews.',
    tech: ['Python', 'AST', 'React', 'GitHub API'],
    github: 'https://github.com/mayankrajput',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
  {
    title: 'Campus Connect',
    tagline: 'College Social & Collaboration Platform',
    description: 'Social platform for college students featuring event management, study groups, resource sharing, real-time notifications, and campus-wide announcements.',
    tech: ['React', 'Firebase', 'Tailwind CSS', 'Node.js'],
    github: 'https://github.com/mayankrajput',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80',
    featured: false,
  },
];

const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null);

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    
    // Smooth 3D tilt tracking mouse position
    const rx = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const ry = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
    el.style.transform = `perspective(1000px) rotateY(${rx}deg) rotateX(${ry}deg) scale(1.01)`;
  };

  const handleLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) scale(1)';
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative rounded-3xl overflow-hidden transition-all duration-500 ease-out"
      style={{
        transformStyle: 'preserve-3d',
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1.5px solid rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(30px)',
        WebkitBackdropFilter: 'blur(30px)',
        boxShadow: '0 15px 40px -15px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(110, 231, 255, 0.3)';
        e.currentTarget.style.boxShadow = '0 25px 50px -15px rgba(110, 231, 255, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
        e.currentTarget.style.boxShadow = '0 15px 40px -15px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)';
      }}
    >
      {/* Glossy sweep reflection sweep */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent translate-x-[-120%] group-hover:translate-x-[120%] transition-transform duration-1000 ease-out pointer-events-none z-10" />

      {/* Image container */}
      <div className="relative h-52 overflow-hidden select-none">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out" 
        />
        {/* Shading/cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/30 to-transparent pointer-events-none" />
        
        {project.featured && (
          <div className="absolute top-4 left-4">
            <span className="text-[9px] font-bold px-3 py-1.5 rounded-full uppercase tracking-[0.15em] backdrop-blur-md"
              style={{
                background: 'rgba(110,231,255,0.08)',
                border: '1.5px solid rgba(110,231,255,0.25)',
                color: '#6EE7FF',
                boxShadow: '0 0 12px rgba(110,231,255,0.15)',
              }}
            >
              ★ Featured
            </span>
          </div>
        )}
        
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <a 
            href={project.demo} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
            style={{ 
              background: 'rgba(255,255,255,0.05)', 
              backdropFilter: 'blur(10px)', 
              border: '1px solid rgba(255,255,255,0.15)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            }}
          >
            <ArrowUpRight className="w-4 h-4 text-white" />
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4" style={{ transform: 'translateZ(35px)' }}>
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight mb-1">{project.title}</h3>
          <p className="text-[11px] text-[#7DD3FC]/80 font-semibold uppercase tracking-wider font-mono">{project.tagline}</p>
        </div>

        <p className="text-[13px] text-white/40 leading-relaxed line-clamp-3">{project.description}</p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tech.map((t) => (
            <span key={t} className="text-[10px] px-2.5 py-1 rounded-lg font-medium"
              style={{ 
                background: 'rgba(255,255,255,0.03)', 
                border: '1.5px solid rgba(255,255,255,0.06)', 
                color: 'rgba(255,255,255,0.5)' 
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3 pt-4 border-t border-white/[0.04]">
          <a 
            href={project.github} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-glass-premium text-xs !px-4 !py-2.5"
          >
            <Github className="w-3.5 h-3.5" />
            <span>Code</span>
          </a>
          <a 
            href={project.demo} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-glass-premium text-xs !px-4 !py-2.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Live Demo</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => (
  <section id="projects" className="py-28 px-4 md:px-8 relative overflow-hidden">
    <div className="max-w-7xl mx-auto mb-16 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#A78BFA] uppercase tracking-[0.2em] mb-5 py-2 px-5 rounded-full"
        style={{ 
          background: 'rgba(255,255,255,0.03)', 
          border: '1.5px solid rgba(255,255,255,0.06)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <FolderGit2 className="w-3.5 h-3.5" />
        <span>Featured Work</span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="text-3xl md:text-5xl font-bold text-white tracking-tight"
      >
        Selected <span className="text-accent-gradient">Projects</span>.
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-sm text-white/35 mt-4 max-w-md mx-auto leading-relaxed"
      >
        Real-world applications built with modern technologies and clean architecture.
      </motion.p>
    </div>

    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
      {projectsData.map((project, idx) => (
        <ProjectCard key={project.title} project={project} index={idx} />
      ))}
    </div>

    {/* Ambient blur lights */}
    <div className="absolute left-[-10%] bottom-[-5%] w-[40%] h-[40%] bg-[#6EE7FF]/[0.02] rounded-full blur-[150px] pointer-events-none" />
    <div className="absolute right-[-10%] top-[10%] w-[35%] h-[35%] bg-[#A78BFA]/[0.015] rounded-full blur-[150px] pointer-events-none" />
  </section>
);

export default Projects;
