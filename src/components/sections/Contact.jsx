import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Github, Linkedin, MapPin, CheckCircle, Loader, MessageCircle } from 'lucide-react';

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setSuccess(false), 4000);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.id]: e.target.value });
  };

  const socials = [
    {
      name: 'Email',
      handle: 'sandeepbihari2005@gmail.com',
      icon: <Mail className="w-5 h-5" />,
      link: 'mailto:sandeepbihari2005@gmail.com',
      iconBg: 'bg-rose-500/20 text-rose-400',
    },
    {
      name: 'GitHub',
      handle: 'sandeepbihari2005',
      icon: <Github className="w-5 h-5" />,
      link: 'https://github.com/sandeepbihari2005',
      iconBg: 'bg-slate-600/40 text-slate-300',
    },
    {
      name: 'LinkedIn',
      handle: 'sandeep-bihari-984b53240',
      icon: <Linkedin className="w-5 h-5" />,
      link: 'https://www.linkedin.com/in/sandeep-bihari-984b53240',
      iconBg: 'bg-blue-500/20 text-blue-400',
    },
    {
      name: 'Location',
      handle: 'Odisha, India',
      icon: <MapPin className="w-5 h-5" />,
      link: '#',
      iconBg: 'bg-emerald-500/20 text-emerald-400',
    },
    {
      name: 'WhatsApp',
      handle: '+91 7846866085',
      icon: <MessageCircle className="w-5 h-5" />,
      link: 'https://wa.me/917846866085',
      iconBg: 'bg-green-500/20 text-green-400',
    },
  ];

  return (
    <section id="contact" className="py-28 w-full relative overflow-hidden">
      {/* Background ambient glows */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-teal-500 dark:text-teal-400 font-semibold text-sm uppercase tracking-widest mb-3">Get In Touch</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-5">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">Connect</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-lg">
            Have a project, internship offer, or just want to say hello? My inbox is always open.
          </p>
        </motion.div>

        {/* === ONE BIG CARD === */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col lg:flex-row"
        >

          {/* ── LEFT PANEL: Profile + Socials ── */}
          <div
            className="lg:w-2/5 relative flex flex-col justify-end p-8 min-h-[420px]"
            style={{
              backgroundImage: "url('/profile-photo.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center 15%',
            }}
          >
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/70 to-slate-900/20" />

            {/* Profile info */}
            <div className="relative z-10 mb-6">
              <h3 className="text-white font-extrabold text-2xl tracking-tight">Sandeep Kumar Bihari</h3>
              <p className="text-teal-400 text-sm font-semibold mt-1">Web Dev · Cybersecurity · AI/ML</p>
              <div className="mt-3 flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-slate-300 text-xs font-medium">Open to opportunities</span>
              </div>
            </div>

            {/* Social links stacked vertically */}
            <div className="relative z-10 space-y-5">
              {socials.map((s, i) => (
                <motion.a
                  key={s.name}
                  href={s.link}
                  target={s.link !== '#' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  className="flex items-center gap-4 group py-1"
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${s.iconBg} backdrop-blur-sm`}>
                    {s.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest leading-none mb-0.5">{s.name}</p>
                    <p className="text-white text-sm font-semibold truncate group-hover:text-teal-400 transition-colors">{s.handle}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* ── RIGHT PANEL: Contact Form ── */}
          <div className="lg:w-3/5 bg-white dark:bg-slate-900/80 backdrop-blur-sm p-8 sm:p-10 flex flex-col justify-center relative overflow-hidden">
            {/* Subtle top-right glow */}
            <div className="absolute -top-20 -right-20 w-56 h-56 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-1 relative z-10">Send a Message</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-8 relative z-10">I'll get back to you within 24 hours.</p>

            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 gap-4 text-center relative z-10"
              >
                <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <CheckCircle className="w-10 h-10 text-emerald-500" />
                </div>
                <h4 className="text-xl font-bold text-slate-800 dark:text-white">Message Sent!</h4>
                <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs">Thanks for reaching out! I'll reply very soon.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Full Name</label>
                    <input
                      type="text" id="name"
                      value={formState.name} onChange={handleChange} required
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500 transition-all text-sm font-medium"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Email Address</label>
                    <input
                      type="email" id="email"
                      value={formState.email} onChange={handleChange} required
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500 transition-all text-sm font-medium"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Your Message</label>
                  <textarea
                    id="message"
                    value={formState.message} onChange={handleChange} required rows={5}
                    placeholder="Hi Sandeep! I'd love to discuss..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500 transition-all resize-none text-sm font-medium"
                  />
                </div>
                <button
                  type="submit" disabled={isSubmitting}
                  className="w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-400 hover:to-blue-500 shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 flex items-center justify-center gap-3 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <><Loader className="w-5 h-5 animate-spin" /><span>Sending...</span></>
                  ) : (
                    <><span>Send Message</span><Send className="w-4 h-4" /></>
                  )}
                </button>

                {/* WhatsApp Quick Connect */}
                <a
                  href="https://wa.me/917846866085"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-xl font-bold text-white bg-[#25D366] hover:bg-[#20bb5a] shadow-lg shadow-green-500/25 hover:shadow-green-500/40 flex items-center justify-center gap-3 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  <span>Chat on WhatsApp</span>
                </a>
              </form>
            )}
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
