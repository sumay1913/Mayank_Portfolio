import React, { useEffect, useRef, useState } from 'react';

const CursorTrail = () => {
  const canvasRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener('resize', checkDesktop);

    if (window.innerWidth < 1024) {
      return () => window.removeEventListener('resize', checkDesktop);
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    let particles = [];
    const mouse = { x: 0, y: 0, px: 0, py: 0, active: false, hovering: false };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e) => {
      mouse.active = true;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      
      const dist = Math.hypot(mouse.x - mouse.px, mouse.y - mouse.py);
      if (dist > 1.2) {
        // Spawn more particles if hovering over an interactive element
        const count = mouse.hovering
 ? Math.min(15, Math.floor(dist / 2) + 6)
 : Math.min(10, Math.floor(dist / 3) + 4);
        for (let i = 0; i < count; i++) {
          particles.push(new CloudParticle(
            mouse.x + (Math.random() - 0.5) * (mouse.hovering ? 26 : 12),
            mouse.y + (Math.random() - 0.5) * (mouse.hovering ? 26 : 12),
            undefined,
            undefined,
            false,
            mouse.hovering
          ));
        }
      }
      mouse.px = mouse.x;
      mouse.py = mouse.y;
    };

    const onLeave = () => { mouse.active = false; };

    const onClick = (e) => {
      // Powerful particle burst on click
      const burstCount = mouse.hovering ? 20 : 12;
      for (let i = 0; i < burstCount; i++) {
        const angle = (Math.PI * 2 * i) / burstCount;
        const speed = (mouse.hovering ? 3 : 2) + Math.random() * (mouse.hovering ? 4 : 3);
        particles.push(new CloudParticle(
          e.clientX, e.clientY,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          true,
          mouse.hovering
        ));
      }
    };

    // Keep track of whether cursor is hovering over interactive elements
    const onMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('.btn-glass-premium') ||
        target.closest('.interactive') ||
        window.getComputedStyle(target).cursor === 'pointer';
        
      mouse.hovering = !!isInteractive;
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('click', onClick);
    window.addEventListener('mouseover', onMouseOver);

    class CloudParticle {
      constructor(x, y, forceVx, forceVy, isBurst, isHovering) {
        this.x = x;
        this.y = y;
        this.isHovering = !!isHovering;
        this.isBurst = !!isBurst;
        
        // Slower movement, cloud/smoke-like trail
        const speedFactor = this.isHovering ? 1.4 : 1.0;
        this.vx = forceVx !== undefined ? forceVx : (Math.random() - 0.5) * 1.4 * speedFactor;
        this.vy = forceVy !== undefined ? forceVy : (Math.random() - 0.5) * 1.2 * speedFactor - 0.4;
        
        // Swell size on hover
        const sizeBase = this.isHovering ? (Math.random() * 35 + 25) : (Math.random() * 25 + 15);
        this.size = this.isBurst ? sizeBase * 0.8 : sizeBase;
        
        // Life span
        this.maxLife = this.isBurst 
          ? (Math.random() * 25 + 15) 
          : (this.isHovering ? Math.random() * 60 + 40 : Math.random() * 45 + 30);
        this.life = this.maxLife;
        
        // Color indexes: 0 = bright cyan/white, 1 = sky blue, 2 = soft violet
        if (this.isHovering) {
          // Hover color selection (brighter, more cyan/white)
          this.colorIdx = Math.random() < 0.6 ? 0 : 1;
        } else {
          this.colorIdx = Math.random() < 0.4 ? 1 : (Math.random() < 0.7 ? 0 : 2);
        }
        
        this.growFactor = 1 + Math.random() * 0.2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        
        // Friction to make it cloud/smoke-like
        this.vx *= 0.96;
        this.vy *= 0.96;
        this.life--;
        
        // Particle size growth/shrink curve
        const lifeRatio = this.life / this.maxLife;
        if (lifeRatio > 0.6) {
          this.size *= 1.01; // swell slightly after creation
        } else {
          this.size *= 0.97; // shrink
        }
      }

      draw() {
        const alpha = Math.max(0, this.life / this.maxLife);
        const eased = alpha * alpha; // Smooth ease out fade
        
        // Sky blue / Cyan / Violet premium palette
        const colors = [
          [200, 243, 255],  // 0: Sky-blue white/cyan
          [110, 211, 252],  // 1: Sky-blue medium
          [167, 139, 250],  // 2: Soft Violet
        ];
        const c = colors[this.colorIdx];
        
        const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
        
        // Premium smoky gradients with multiple color stops
        const opacityMult = this.isHovering ? 0.65 : 0.45;
        grad.addColorStop(0, `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${eased * opacityMult})`);
        grad.addColorStop(0.4, `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${eased * opacityMult * 0.5})`);
        grad.addColorStop(0.7, `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${eased * opacityMult * 0.15})`);
        grad.addColorStop(1, `rgba(${c[0]}, ${c[1]}, ${c[2]}, 0)`);

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }
    }

    const animate = () => {
      console.log("CursorTrail Running");
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Core custom cursor glow (the spot/pointer itself)
      if (mouse.active) {
        const glowRadius = mouse.hovering ? 80 : 60;
        
        // Outer interactive halo
        const g3 = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, glowRadius);
        g3.addColorStop(0, mouse.hovering ? 'rgba(110, 231, 255, 0.12)' : 'rgba(110, 231, 255, 0.05)');
        g3.addColorStop(1, 'rgba(110, 231, 255, 0)');
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, glowRadius, 0, Math.PI * 2);
        ctx.fillStyle = g3;
        ctx.fill();

        // Inner glowing core
        const coreRadius = mouse.hovering ? 14 : 10;
        const g1 = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, coreRadius);
        g1.addColorStop(0, mouse.hovering ? 'rgba(255, 255, 255, 0.95)' : 'rgba(200, 240, 255, 0.9)');
        g1.addColorStop(0.5, mouse.hovering ? 'rgba(110, 231, 255, 0.6)' : 'rgba(110, 231, 255, 0.35)');
        g1.addColorStop(1, 'rgba(110, 231, 255, 0)');
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, coreRadius, 0, Math.PI * 2);
        ctx.fillStyle = g1;
        ctx.fill();
      }

      // Render and update smoke particles
      for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].life <= 0 || particles[i].size < 0.5) {
          particles.splice(i, 1);
        }
      }

      // Cap particles for performance
      const maxCount = mouse.hovering ? 300 : 200;
      if (particles.length > maxCount) {
        particles.splice(0, particles.length - maxCount);
      }

      raf = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', checkDesktop);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('click', onClick);
      window.removeEventListener('mouseover', onMouseOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  // if (!isDesktop) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[99999] w-full h-full"
    />
  );
};

export default CursorTrail;
