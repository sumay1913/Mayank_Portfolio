import React from 'react';
import { Github, Linkedin, MessageCircle, Mail, ArrowUp, Heart } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

 const socialLinks = [
  {
    name: 'GitHub',
    icon: Github,
    href: 'https://github.com/sumay1913'
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/mayank-rajput-b77689277/'
  },
  {
    name: 'WhatsApp',
    icon: MessageCircle,
    href: 'https://wa.me/917897218397?text=Hi%20Mayank,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.'
  },
  {
    name: 'Email',
    icon: Mail,
    href: 'mailto:mayankrajput3440@gmail.com'
  }
];

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Journey', href: '#journey' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative pt-20 pb-8 px-4 md:px-8" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[50%] h-[25%] bg-[#6EE7FF]/[0.02] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <span className="text-sm font-bold" style={{ color: '#6EE7FF' }}>M</span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-white tracking-wide">Mayank Rajput</h3>
                <p className="text-[10px] text-white/25 uppercase tracking-[0.15em]">Full Stack Developer</p>
              </div>
            </div>
            <p className="text-xs text-white/20 leading-relaxed max-w-xs">
              Building modern web experiences with clean code, thoughtful design, and a passion for continuous learning.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-[9px] text-white/25 uppercase tracking-[0.25em] font-semibold mb-4">Navigation</h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href}
                  className="text-xs text-white/25 hover:text-white/60 transition-colors duration-300 py-1 font-medium"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-[9px] text-white/25 uppercase tracking-[0.25em] font-semibold mb-4">Connect</h4>
            <div className="flex gap-3">
              {socialLinks.map((s) => {
                const Icon = s.icon;
                return (
                  <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" title={s.name}
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.25)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.color = '#fff'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = 'rgba(255,255,255,0.25)'; }}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Gradient divider */}
        <div className="h-px mb-8" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.06), transparent)' }} />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-white/15 flex items-center gap-1.5 font-medium">
            © {new Date().getFullYear()} Mayank Rajput
            <span className="text-white/8">·</span>
            <span className="flex items-center gap-1">
              Built with <Heart className="w-3 h-3 text-rose-400/40" fill="currentColor" /> using React
            </span>
          </p>
          <button onClick={scrollToTop} title="Back to top"
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.25)' }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(110,231,255,0.2)'; e.currentTarget.style.color = '#6EE7FF'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = 'rgba(255,255,255,0.25)'; }}
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
