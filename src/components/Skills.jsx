import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Settings, GraduationCap, Cpu, Layers } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend',
    icon: Code2,
    color: '#6EE7FF',
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Backend & APIs',
    icon: Cpu,
    color: '#7DD3FC',
    skills: ['Node.js', 'Express.js', 'C', 'Java', 'REST APIs'],
  },
  {
    title: 'Databases',
    icon: Database,
    color: '#A78BFA',
    skills: ['MongoDB', 'MySQL', 'SQL Queries', 'Mongoose'],
  },
  {
    title: 'Tools & Workflow',
    icon: Settings,
    color: '#7DD3FC',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Figma'],
  },
  {
    title: 'Currently Learning',
    icon: GraduationCap,
    color: '#6EE7FF',
    skills: ['TypeScript', 'Next.js 15', 'AI Integrations', 'Docker'],
  },
];

const SkillCard = ({ category, index }) => {
  const cardRef = useRef(null);

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientX - rect.left) / rect.width - 0.5) * 15;
    const ry = ((e.clientY - rect.top) / rect.height - 0.5) * -15;
    el.style.transform = `perspective(600px) rotateY(${rx}deg) rotateX(${ry}deg) translateZ(10px)`;
  };

  const handleLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = 'perspective(600px) rotateY(0) rotateX(0) translateZ(0)';
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl p-6 transition-all duration-500 cursor-default"
      style={{
        transformStyle: 'preserve-3d',
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.05)',
        backdropFilter: 'blur(10px)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `${category.color}25`;
        e.currentTarget.style.boxShadow = `0 0 40px ${category.color}12`;
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <div className="flex items-center gap-3.5 mb-5" style={{ transform: 'translateZ(25px)' }}>
        <div className="w-11 h-11 rounded-xl flex items-center justify-center"
          style={{ background: `${category.color}10`, border: `1px solid ${category.color}20`, color: category.color }}
        >
          <category.icon className="w-5 h-5" />
        </div>
        <h3 className="text-sm font-bold tracking-wider text-white uppercase">{category.title}</h3>
      </div>

      <div className="flex flex-wrap gap-2" style={{ transform: 'translateZ(15px)' }}>
        {category.skills.map((skill) => (
          <span key={skill} className="text-[11px] px-3 py-1.5 rounded-lg font-medium transition-all duration-300"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.45)' }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${category.color}30`; e.currentTarget.style.color = 'rgba(255,255,255,0.8)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'rgba(255,255,255,0.45)'; }}
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => (
  <section id="skills" className="py-28 px-4 md:px-8 relative overflow-hidden">
    <div className="max-w-7xl mx-auto mb-16 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center gap-2 text-xs font-medium text-[#6EE7FF] uppercase tracking-[0.2em] mb-5 py-2 px-5 rounded-full"
        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        <Layers className="w-3.5 h-3.5" />
        <span>Technical Stack</span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="text-3xl md:text-5xl font-bold text-white tracking-tight"
      >
        Core <span className="text-accent-gradient">Skills</span>.
      </motion.h2>
    </div>

    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {skillCategories.map((cat, idx) => (
        <SkillCard key={cat.title} category={cat} index={idx} />
      ))}
    </div>

    <div className="absolute right-[-10%] top-[30%] w-[35%] h-[35%] bg-[#A78BFA]/[0.02] rounded-full blur-[150px] pointer-events-none" />
  </section>
);

export default Skills;
