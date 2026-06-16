import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const canvasRef = useRef(null);

  // Determine message based on progress percentage
  const getMessage = (p) => {
    if (p < 20) return 'Connecting to Mayank...';
    if (p < 45) return 'Loading Projects...';
    if (p < 70) return 'Syncing Portfolio...';
    if (p < 90) return 'Establishing Connection...';
    return 'Access Granted.';
  };

  // Canvas particle background effect inside loader
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrame;
    let particles = [];

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    class Particle {
      constructor() {
        this.reset();
        this.y = Math.random() * canvas.height; // start scattered
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 10;
        this.size = Math.random() * 2 + 1;
        this.speed = Math.random() * 0.5 + 0.2;
        this.alpha = Math.random() * 0.5 + 0.2;
        this.decay = Math.random() * 0.001 + 0.0005;
      }

      update() {
        this.y -= this.speed;
        this.alpha -= this.decay;
        if (this.y < -10 || this.alpha <= 0) {
          this.reset();
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(110, 231, 255, ${this.alpha})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#6EE7FF';
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      }
    }

    // Initialize particles
    for (let i = 0; i < 40; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrame = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  // Smooth loading progression (takes ~3.2 seconds to reach 100%)
  // Then holds 100% (ACCESS GRANTED) for ~1.6 seconds. Total ~4.8 seconds.
  useEffect(() => {
    let startTimestamp = null;
    const duration = 3200; // 3.2 seconds to go from 0 to 100

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progressPercent = Math.min((elapsed / duration) * 100, 100);

      setProgress(progressPercent);

      if (progressPercent < 100) {
        requestAnimationFrame(step);
      } else {
        // We reached 100%. Hold for 1.6 seconds for the premium reveal animation
        const exitTimeout = setTimeout(() => {
          setExiting(true);
          // Actual finish callback after exit animation completes
          const finishTimeout = setTimeout(() => {
            onFinish();
          }, 800);
          return () => clearTimeout(finishTimeout);
        }, 1600);

        return () => clearTimeout(exitTimeout);
      }
    };

    const animFrame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animFrame);
  }, [onFinish]);

  const activeMessage = getMessage(progress);
  const isComplete = progress >= 100;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[99999] bg-[#030303] flex items-center justify-center select-none overflow-hidden"
    >
      {/* Dynamic Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-50" />

      {/* Cyber ambient glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#6EE7FF]/5 rounded-full blur-[120px] animate-pulse pointer-events-none" style={{ animationDuration: '4s' }} />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#A78BFA]/5 rounded-full blur-[120px] animate-pulse pointer-events-none" style={{ animationDuration: '5s' }} />

      <div className="relative z-10 w-full max-w-md px-6">
        {/* Main premium glass card */}
        <motion.div
          animate={isComplete ? {
            scale: [1, 1.03, 1.02],
            boxShadow: [
              '0 25px 80px -20px rgba(110, 231, 255, 0.08), 0 0 0 1px rgba(255,255,255,0.05) inset',
              '0 30px 100px -15px rgba(110, 231, 255, 0.2), 0 0 0 1px rgba(110,231,255,0.2) inset',
              '0 28px 90px -18px rgba(110, 231, 255, 0.15), 0 0 0 1px rgba(110,231,255,0.15) inset'
            ]
          } : {}}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="relative rounded-[2rem] overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.02)',
            backdropFilter: 'blur(50px)',
            WebkitBackdropFilter: 'blur(50px)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 25px 80px -20px rgba(110, 231, 255, 0.08), 0 0 0 1px rgba(255,255,255,0.05) inset',
          }}
        >
          {/* Top gloss overlay */}
          <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none" />

          {/* Digital Scan Line Animation */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-[0.04]"
            style={{
              backgroundImage: 'linear-gradient(to bottom, transparent 95%, #6EE7FF 95%)',
              backgroundSize: '100% 40px',
              animation: 'scanline 6s linear infinite',
            }}
          />
          <style>{`
            @keyframes scanline {
              0% { background-position-y: 0px; }
              100% { background-position-y: 800px; }
            }
          `}</style>

          <div className="relative z-10 p-8 sm:p-10">
            {/* Hexagonal logo container */}
            <div className="flex justify-center mb-8">
              <motion.div
                animate={isComplete ? {
                  rotate: [0, 90, 360],
                  scale: [1, 1.15, 1],
                } : { rotate: 360 }}
                transition={isComplete ? {
                  duration: 1.2,
                  ease: [0.16, 1, 0.3, 1]
                } : {
                  duration: 6,
                  ease: 'linear',
                  repeat: Infinity
                }}
                className="relative"
              >
                {/* Glow ring */}
                <div className={`absolute inset-[-8px] rounded-2xl transition-all duration-1000 blur-xl ${
                  isComplete 
                    ? 'bg-gradient-to-tr from-[#6EE7FF]/40 to-[#A78BFA]/40 scale-125' 
                    : 'bg-gradient-to-tr from-[#6EE7FF]/15 to-[#A78BFA]/15'
                }`} />
                <div 
                  className="relative w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500"
                  style={{
                    background: isComplete 
                      ? 'linear-gradient(135deg, rgba(110,231,255,0.25), rgba(167,139,250,0.25))'
                      : 'linear-gradient(135deg, rgba(110,231,255,0.12), rgba(167,139,250,0.12))',
                    border: isComplete 
                      ? '1px solid rgba(110,231,255,0.4)'
                      : '1px solid rgba(255,255,255,0.12)',
                    boxShadow: isComplete 
                      ? '0 0 35px rgba(110,231,255,0.3), inset 0 0 15px rgba(110,231,255,0.1)'
                      : '0 0 20px rgba(110,231,255,0.05)',
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L21.5 7.5V16.5L12 22L2.5 16.5V7.5L12 2Z" stroke="url(#hexGrad)" strokeWidth="1.5" strokeLinejoin="round" />
                    <path d="M12 8L16 10.5V15.5L12 18L8 15.5V10.5L12 8Z" stroke="url(#hexGrad)" strokeWidth="1.2" strokeLinejoin="round" />
                    <defs>
                      <linearGradient id="hexGrad" x1="2" y1="2" x2="22" y2="22">
                        <stop offset="0%" stopColor="#6EE7FF" />
                        <stop offset="100%" stopColor="#A78BFA" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </motion.div>
            </div>

            {/* Current Active Step Message */}
            <div className="h-16 flex flex-col justify-center items-center mb-6 text-center font-mono">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMessage}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col items-center gap-2"
                >
                  <span className={`text-xs tracking-wider transition-colors duration-300 ${
                    isComplete ? 'text-[#6EE7FF] font-bold shadow-pulse' : 'text-white/60'
                  }`}>
                    {activeMessage}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Progress Bar & Percentage */}
            <div className="space-y-4">
              <div className="relative h-[4px] rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.03)' }}>
                <div
                  className="absolute inset-y-0 left-0 rounded-full transition-all duration-100 ease-out"
                  style={{
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, #6EE7FF, #7DD3FC, #A78BFA)',
                    boxShadow: '0 0 12px rgba(110,231,255,0.5)',
                  }}
                />
                <motion.div
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                />
              </div>

              <div className="flex items-center justify-between font-mono">
                <span className="text-[9px] text-white/20 tracking-widest uppercase">
                  {isComplete ? 'Ready' : 'Syncing'}
                </span>
                <span className="text-[10px] text-white/40 font-bold tabular-nums">
                  {Math.round(progress)}%
                </span>
              </div>
            </div>

            {/* Large Access Granted reveal */}
            <AnimatePresence>
              {isComplete && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-8 pt-6 text-center border-t border-white/[0.04]"
                >
                  <motion.h2
                    animate={{
                      textShadow: [
                        '0 0 0px rgba(110,231,255,0)',
                        '0 0 15px rgba(110,231,255,0.4)',
                        '0 0 0px rgba(110,231,255,0)'
                      ]
                    }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="text-[13px] font-bold tracking-[0.2em] font-mono"
                    style={{
                      background: 'linear-gradient(90deg, #6EE7FF, #A78BFA)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    CONNECTED TO MAYANK RAJPUT
                  </motion.h2>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-[9px] text-[#6EE7FF] font-mono tracking-[0.4em] uppercase mt-2.5 font-bold animate-pulse"
                  >
                    ACCESS GRANTED
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
