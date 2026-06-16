import React, { useEffect, useRef } from 'react';

const BackgroundGrid = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const gridRef = useRef(null);
  const blobsRef = useRef(null);

  // Scroll Parallax Effect (direct DOM updates for peak 60fps performance)
  useEffect(() => {
    const gridEl = gridRef.current;
    const blobsEl = blobsRef.current;
    const canvasEl = canvasRef.current;

    const handleScroll = () => {
      const scrolled = window.scrollY;
      
      // Grid moves slowest
      if (gridEl) {
        gridEl.style.transform = `translateY(${scrolled * 0.08}px) translateZ(0)`;
      }
      // Star particles and lines in canvas move at a medium speed
      if (canvasEl) {
        canvasEl.style.transform = `translateY(${scrolled * 0.12}px) translateZ(0)`;
      }
      // Soft ambient glow blobs move fastest
      if (blobsEl) {
        blobsEl.style.transform = `translateY(${scrolled * 0.18}px) translateZ(0)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Particle simulation on canvas
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    let raf;
    let tick = 0;

    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      container.style.setProperty('--x', `${e.clientX - rect.left}px`);
      container.style.setProperty('--y', `${e.clientY - rect.top}px`);
    };
    container.addEventListener('mousemove', onMouseMove);

    let w = (canvas.width = container.offsetWidth);
    let h = (canvas.height = container.offsetHeight);

    const onResize = () => {
      if (!container || !canvas) return;
      w = canvas.width = container.offsetWidth;
      h = canvas.height = container.offsetHeight;
    };
    window.addEventListener('resize', onResize);

    // Dynamic Star Particles
    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.vx = (Math.random() - 0.5) * 0.25;
        this.vy = (Math.random() - 0.5) * 0.25;
        
        // 3 tiers of stars for visual depth
        const tier = Math.random();
        if (tier < 0.55) { 
          this.radius = 0.7 + Math.random() * 0.4; 
          this.tier = 0; 
        } else if (tier < 0.88) { 
          this.radius = 1.3 + Math.random() * 0.6; 
          this.tier = 1; 
        } else { 
          this.radius = 2.2 + Math.random() * 0.8; 
          this.tier = 2; // large stars with soft glows
        }
        
        this.baseAlpha = this.tier === 2 ? 0.35 + Math.random() * 0.35 : 0.12 + Math.random() * 0.25;
        this.alpha = this.baseAlpha;
        this.colorType = Math.random(); // cyan, blue, violet distribution
        this.twinkleSpeed = 0.015 + Math.random() * 0.025;
        this.twinkleOffset = Math.random() * Math.PI * 2;
      }
      update(t) {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > w) this.vx = -this.vx;
        if (this.y < 0 || this.y > h) this.vy = -this.vy;
        
        // Twinkle large stars
        if (this.tier === 2) {
          this.alpha = this.baseAlpha * (0.45 + 0.55 * Math.sin(t * this.twinkleSpeed + this.twinkleOffset));
        }
      }
      draw() {
        let c;
        if (this.colorType < 0.45) c = [110, 231, 255]; // cyan
        else if (this.colorType < 0.75) c = [125, 211, 252]; // blue
        else c = [167, 139, 250]; // violet

        // Render soft halo glow around large stars
        if (this.tier === 2) {
          const glow = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius * 3.5);
          glow.addColorStop(0, `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${this.alpha * 0.25})`);
          glow.addColorStop(1, `rgba(${c[0]}, ${c[1]}, ${c[2]}, 0)`);
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.radius * 3.5, 0, Math.PI * 2);
          ctx.fillStyle = glow;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${this.alpha})`;
        ctx.fill();
      }
    }

    const particleCount = Math.min(100, Math.floor((w * h) / 14000));
    const particles = Array.from({ length: particleCount }, () => new Particle());

    // Very large drifting ambient background orbs inside canvas
    class FloatingOrb {
      constructor() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.vx = (Math.random() - 0.5) * 0.12;
        this.vy = (Math.random() - 0.5) * 0.12;
        this.size = 110 + Math.random() * 140;
        const r = Math.random();
        this.color = r < 0.35 ? [110, 231, 255] : r < 0.70 ? [167, 139, 250] : [125, 211, 252];
        this.alpha = 0.012 + Math.random() * 0.012;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < -this.size) this.x = w + this.size;
        if (this.x > w + this.size) this.x = -this.size;
        if (this.y < -this.size) this.y = h + this.size;
        if (this.y > h + this.size) this.y = -this.size;
      }
      draw() {
        const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
        g.addColorStop(0, `rgba(${this.color[0]}, ${this.color[1]}, ${this.color[2]}, ${this.alpha})`);
        g.addColorStop(1, `rgba(${this.color[0]}, ${this.color[1]}, ${this.color[2]}, 0)`);
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      }
    }

    const orbs = Array.from({ length: 4 }, () => new FloatingOrb());

    const drawConnections = (t) => {
      const maxDist = 120;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            const pulse = 0.75 + 0.25 * Math.sin(t * 0.012 + i);
            const alpha = (1 - dist / maxDist) * 0.07 * pulse;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            const ci = particles[i].colorType < 0.5 ? '110, 231, 255' : '167, 139, 250';
            ctx.strokeStyle = `rgba(${ci}, ${alpha})`;
            ctx.lineWidth = 0.45;
            ctx.stroke();
          }
        }
      }
    };

    const render = () => {
      tick++;
      ctx.clearRect(0, 0, w, h);

      // Render ambient canvas orbs
      orbs.forEach((o) => { o.update(); o.draw(); });

      // Render stars
      particles.forEach((p) => { p.update(tick); p.draw(); });

      // Connect star clusters
      drawConnections(tick);

      raf = requestAnimationFrame(render);
    };

    render();

    return () => {
      container.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full min-h-screen overflow-hidden pointer-events-none z-0 bg-[#030303]"
      style={{ '--x': '0px', '--y': '0px' }}
    >
      {/* Subtle grid layer with parallax */}
      <div 
        ref={gridRef}
        className="absolute inset-0 tech-grid opacity-[0.35] will-change-transform" 
      />

      {/* Large glowing ambient blobs with parallax */}
      <div 
        ref={blobsRef}
        className="absolute inset-0 pointer-events-none overflow-hidden will-change-transform"
      >
        <div className="absolute top-[8%] left-[2%] w-[58rem] h-[58rem] rounded-full bg-[#6EE7FF]/[0.05] blur-[170px] animate-pulse-slow mix-blend-screen" />
        <div className="absolute bottom-[8%] right-[2%] w-[54rem] h-[54rem] rounded-full bg-[#A78BFA]/[0.05] blur-[170px] animate-pulse-slow mix-blend-screen" style={{ animationDelay: '3s' }} />
        <div className="absolute top-[40%] left-[35%] w-[45rem] h-[45rem] rounded-full bg-[#7DD3FC]/[0.04] blur-[150px] animate-pulse-slow mix-blend-screen" style={{ animationDelay: '6s' }} />
      </div>

      {/* Mouse reactive cursor lights */}
      <div className="absolute inset-0 glow-spotlight pointer-events-none" />
      <div className="absolute inset-0 glow-spotlight-violet pointer-events-none" />

      {/* Canvas layer with particles and minor parallax */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full block will-change-transform" 
      />
    </div>
  );
};

export default BackgroundGrid;
