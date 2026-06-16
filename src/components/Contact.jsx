import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mail, MapPin, Github, Linkedin , CheckCircle, Loader2, MessageCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ access_key: '1c32a144-118e-4f41-a757-6f2eab9e1082', ...formData }),
      });
      setStatus(res.ok ? 'success' : 'error');
      if (res.ok) setFormData({ name: '', email: '', message: '' });
    } catch { setStatus('error'); }
    setTimeout(() => setStatus('idle'), 4000);
  };

  const inputStyle = {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '0.75rem',
    padding: '0.875rem 1rem',
    color: '#fff',
    fontSize: '0.875rem',
    outline: 'none',
    transition: 'all 0.3s',
    width: '100%',
  };

  const inputFocus = (e) => {
    e.target.style.borderColor = 'rgba(110,231,255,0.35)';
    e.target.style.boxShadow = '0 0 25px rgba(110,231,255,0.08)';
  };
  const inputBlur = (e) => {
    e.target.style.borderColor = 'rgba(255,255,255,0.08)';
    e.target.style.boxShadow = 'none';
  };

  const socials = [
    { name: 'GitHub', icon: Github, href: 'https://github.com/sumay1913', hoverColor: 'rgba(255,255,255,0.15)' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/mayank-rajput-b77689277/', hoverColor: 'rgba(125,211,252,0.15)' },
    {
  name: 'WhatsApp',
  icon: MessageCircle,
  href: 'https://wa.me/917897218397?text=Hi%20Mayank,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.',
  hoverColor: 'rgba(52,211,153,0.15)'
}
  ];

  return (
    <section id="contact" className="py-28 px-4 md:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#A78BFA] uppercase tracking-[0.2em] mb-5 py-2 px-5 rounded-full"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>Get In Touch</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-3xl md:text-5xl font-bold text-white tracking-tight"
        >
          Let's <span className="text-accent-gradient">Connect</span>.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-sm text-white/25 mt-4 max-w-md mx-auto"
        >
          Have an idea, internship opportunity, or just want to say hello? Drop a message.
        </motion.p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Info column */}
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="lg:col-span-2 flex flex-col gap-5"
        >
          <div className="rounded-2xl p-6 space-y-6" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Contact Details</h3>
            {[
              { icon: Mail, label: 'Email', value: 'mayankrajput3440@gmail.com', href: 'mailto:mayankrajput3440@gmail.com', color: '#6EE7FF' },
              { icon: MapPin, label: 'Location', value: 'Greater Noida, India', color: '#A78BFA' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${item.color}10`, border: `1px solid ${item.color}20`, color: item.color }}
                  >
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-[9px] text-white/20 uppercase tracking-[0.2em] font-semibold">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="text-sm text-white/60 hover:text-[#6EE7FF] transition-colors font-medium">{item.value}</a>
                    ) : (
                      <span className="text-sm text-white/60 font-medium">{item.value}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl p-6" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Socials</h3>
            <div className="flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" title={s.name}
                    className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.3)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.color = '#fff'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = 'rgba(255,255,255,0.3)'; }}
                  >
                    <Icon className="w-4.5 h-4.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Availability */}
          <div className="rounded-2xl p-5" style={{ background: 'rgba(110,231,255,0.03)', border: '1px solid rgba(110,231,255,0.1)' }}>
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400" />
              </span>
              <div>
                <div className="text-sm font-semibold text-white">Open for Opportunities</div>
                <div className="text-[11px] text-white/35">Internships, Freelance & Collaboration</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }}
          className="lg:col-span-3"
        >
          <form onSubmit={handleSubmit} className="relative rounded-3xl overflow-hidden p-7 sm:p-9"
            style={{
              background: 'rgba(255,255,255,0.03)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 25px 60px -20px rgba(0,0,0,0.4)',
            }}
          >
            <div className="absolute top-0 left-0 right-0 h-1/4 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none rounded-3xl" />

            <div className="relative z-10 space-y-6">
              <h3 className="text-lg font-bold text-white tracking-tight">Send a Message</h3>

              <div className="space-y-2">
                <label className="text-[9px] text-white/25 uppercase tracking-[0.2em] font-semibold block">Your Name</label>
                <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="John Doe"
                  style={inputStyle} onFocus={inputFocus} onBlur={inputBlur}
                  className="placeholder:text-white/10 font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[9px] text-white/25 uppercase tracking-[0.2em] font-semibold block">Email Address</label>
                <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="john@example.com"
                  style={inputStyle} onFocus={inputFocus} onBlur={inputBlur}
                  className="placeholder:text-white/10 font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[9px] text-white/25 uppercase tracking-[0.2em] font-semibold block">Message</label>
                <textarea name="message" required rows="5" value={formData.message} onChange={handleChange} placeholder="Tell me about your project..."
                  style={{ ...inputStyle, resize: 'none' }} onFocus={inputFocus} onBlur={inputBlur}
                  className="placeholder:text-white/10 font-medium"
                />
              </div>

              <button type="submit" disabled={status === 'sending'}
                className="w-full py-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2.5 transition-all duration-500 disabled:opacity-50"
                style={{
                  background: 'linear-gradient(135deg, rgba(110,231,255,0.15), rgba(167,139,250,0.15))',
                  border: '1px solid rgba(110,231,255,0.2)',
                  color: '#fff',
                  boxShadow: '0 0 30px rgba(110,231,255,0.05)',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 0 40px rgba(110,231,255,0.15)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 0 30px rgba(110,231,255,0.05)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <AnimatePresence mode="wait">
                  {status === 'idle' && <motion.span key="i" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2"><Send className="w-4 h-4" /> Send Message</motion.span>}
                  {status === 'sending' && <motion.span key="s" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Sending...</motion.span>}
                  {status === 'success' && <motion.span key="ok" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2" style={{ color: '#6EE7FF' }}><CheckCircle className="w-4 h-4" />   Thanks for reaching out! Mayank will get back to you soon.</motion.span>}
                  {status === 'error' && <motion.span key="err" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2 text-rose-400">Failed. Try again.</motion.span>}
                </AnimatePresence>
              </button>
            </div>
          </form>
        </motion.div>
      </div>

      <div className="absolute right-[-10%] bottom-[-5%] w-[35%] h-[35%] bg-[#A78BFA]/[0.02] rounded-full blur-[150px] pointer-events-none" />
    </section>
  );
};

export default Contact;
