import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, Heart, Share2 } from 'lucide-react';

const concepts = [
  {
    id: 1,
    title: 'AI Integrations',
    subtitle: 'Agents & LLMs',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80',
    tags: ['OpenAI', 'Gemini API', 'LangChain'],
  },
  {
    id: 2,
    title: 'Next.js 15',
    subtitle: 'Server Action Architecture',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=400&q=80',
    tags: ['App Router', 'RSC', 'Optimistic UI'],
  },
  {
    id: 3,
    title: '3D Web UIs',
    subtitle: 'WebGL & Canvas Physics',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=400&q=80',
    tags: ['Three.js', 'Framer', 'WebGL'],
  },
  {
    id: 4,
    title: 'Cloud Architecture',
    subtitle: 'Scalable Systems',
    image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=400&q=80',
    tags: ['Docker', 'AWS', 'Microservices'],
  },
];

const GlassWidget = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [liked, setLiked] = useState(false);

  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % concepts.length);
  const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + concepts.length) % concepts.length);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
      className="relative w-full max-w-sm mx-auto glass-panel-premium rounded-[2rem] p-6 shadow-2xl select-none overflow-hidden"
    >
      {/* Glossy overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/3 to-white/8 pointer-events-none rounded-[2rem]" />

      {/* Header */}
      <div className="flex items-center justify-between mb-5 relative z-10">
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 rounded-full overflow-hidden border border-white/15 bg-white/5">
            <img src="./portrait.jpeg" alt="Mayank" className="w-full h-full object-cover object-top scale-110"
              onError={(e) => { e.target.src = ''; }} />
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-white font-semibold">Mayank Rajput</span>
            <span className="text-[9px] text-white/30">Exploring Ideas</span>
          </div>
        </div>
        <span className="text-[9px] px-2.5 py-1 rounded-full bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20 font-medium">
          Creative
        </span>
      </div>

      {/* Title */}
      <div className="flex flex-col mb-4 relative z-10">
        <div className="flex items-center gap-1.5 text-xs text-accent-cyan/80 mb-1">
          <Sparkles className="w-3.5 h-3.5 text-accent-cyan" />
          <span className="font-medium">Personal Feed</span>
        </div>
        <h3 className="text-lg font-bold tracking-tight text-white">Trending Concepts</h3>
      </div>

      {/* Slider */}
      <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-black/40 border border-white/5 mb-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 w-full h-full"
          >
            <img src={concepts[currentIndex].image} alt={concepts[currentIndex].title} className="w-full h-full object-cover opacity-50" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full p-4 flex flex-col justify-end">
              <span className="text-[10px] text-accent-cyan mb-1 font-medium">
                CONCEPT {concepts[currentIndex].id.toString().padStart(2, '0')}
              </span>
              <h4 className="text-lg font-bold text-white leading-tight mb-1">{concepts[currentIndex].title}</h4>
              <p className="text-xs text-white/50 mb-3">{concepts[currentIndex].subtitle}</p>
              <div className="flex flex-wrap gap-1.5">
                {concepts[currentIndex].tags.map((tag) => (
                  <span key={tag} className="text-[9px] px-2 py-0.5 rounded bg-white/8 text-white/60 border border-white/5 font-medium">{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Floating action buttons */}
        <div className="absolute left-3 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-10">
          <button onClick={() => setLiked(!liked)} className={`w-8 h-8 rounded-full flex items-center justify-center border backdrop-blur-md transition-all duration-300 ${liked ? 'bg-rose-500/20 border-rose-500/50 text-rose-400' : 'bg-black/30 border-white/10 text-white/60 hover:bg-white/10'}`}>
            <Heart className="w-3.5 h-3.5" fill={liked ? "currentColor" : "none"} />
          </button>
          <button className="w-8 h-8 rounded-full flex items-center justify-center border bg-black/30 border-white/10 text-white/60 hover:bg-white/10 backdrop-blur-md transition-all">
            <Share2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Nav Controls */}
      <div className="flex items-center justify-between text-xs text-white/40 relative z-10">
        <button onClick={handlePrev} className="w-9 h-9 rounded-full border border-white/8 bg-white/3 hover:bg-white/8 flex items-center justify-center text-white transition-all">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="flex flex-col items-center">
          <span className="text-[10px] tracking-widest text-white/25 uppercase font-medium">Browse</span>
          <span className="text-white font-bold">{String(currentIndex + 1).padStart(2, '0')} <span className="text-white/15">/</span> {String(concepts.length).padStart(2, '0')}</span>
        </div>
        <button onClick={handleNext} className="w-9 h-9 rounded-full border border-white/8 bg-white/3 hover:bg-white/8 flex items-center justify-center text-white transition-all">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};

export default GlassWidget;
