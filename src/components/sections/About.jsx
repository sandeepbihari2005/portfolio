import React from 'react';
import { motion } from 'framer-motion';
import { Code, Zap, Trophy, GraduationCap, Brain, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-scroll';

const highlights = [
  { icon: <GraduationCap className="w-5 h-5" />, label: 'Education', value: 'B.Tech @ GIET University', color: 'text-teal-400', bg: 'bg-teal-500/10 border-teal-500/20' },
  { icon: <Code className="w-5 h-5" />, label: 'Focus', value: 'Web Development', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
  { icon: <Brain className="w-5 h-5" />, label: 'Exploring', value: 'AI / ML & Cybersecurity', color: 'text-violet-400', bg: 'bg-violet-500/10 border-violet-500/20' },
  { icon: <Trophy className="w-5 h-5" />, label: 'Achievement', value: 'State Silver Medalist (100m)', color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
];

const About = () => {
  return (
    <section id="about" className="py-28 w-full relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-teal-500 dark:text-teal-400 font-semibold text-sm uppercase tracking-widest mb-3">Who I Am</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-400 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── LEFT: Circular Profile Card (previous preferred design) ── */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative flex justify-center"
          >
            <div className="relative max-w-sm w-full">
              {/* Glass Profile Card */}
              <div className="glass border border-slate-200 dark:border-slate-800 rounded-3xl p-10 flex flex-col items-center text-center shadow-2xl">

                {/* Circular Avatar with glowing ring */}
                <div className="relative mb-7">
                  {/* Outer ambient glow */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 blur-lg opacity-50 scale-110" />
                  {/* Gradient ring */}
                  <div className="relative w-48 h-48 rounded-full p-[3px] bg-gradient-to-br from-teal-400 to-blue-500">
                    <div className="w-full h-full rounded-full overflow-hidden border-4 border-slate-900 dark:border-slate-950">
                      <img
                        src="/profile-photo.jpg"
                        alt="Sandeep Kumar Bihari"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                </div>

                <h3 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-1 tracking-tight">
                  Sandeep Kumar Bihari
                </h3>
                <p className="text-teal-500 dark:text-teal-400 font-semibold text-sm mb-7">
                  Web Developer &amp; Cybersecurity Enthusiast
                </p>

                {/* Chips */}
                <div className="flex gap-3 flex-wrap justify-center">
                  <span className="px-3 py-1.5 text-xs font-bold rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20">B.Tech Student</span>
                  <span className="px-3 py-1.5 text-xs font-bold rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">GIET University</span>
                  <span className="px-3 py-1.5 text-xs font-bold rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-500/20">🤖 AI/ML</span>
                  <span className="px-3 py-1.5 text-xs font-bold rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">Odisha, India</span>
                </div>
              </div>

              {/* Floating badge — top right */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 glass px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center gap-2.5 shadow-xl"
              >
                <Zap className="text-yellow-400 w-5 h-5" />
                <span className="font-bold text-sm">Fast Learner</span>
              </motion.div>

              {/* Floating badge — bottom left */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-4 -left-4 glass px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center gap-2.5 shadow-xl"
              >
                <ShieldCheck className="text-teal-400 w-5 h-5" />
                <span className="font-bold text-sm">Cybersecurity</span>
              </motion.div>
            </div>
          </motion.div>


          {/* ── RIGHT: Text Content ── */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-7"
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-white mb-5 tracking-tight leading-snug">
                Building Digital Experiences <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">That Matter</span>
              </h3>

              <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed">
                <p>
                  Hello! I'm <span className="font-semibold text-slate-800 dark:text-white">Sandeep Kumar Bihari</span>, a B.Tech student at GIET University with a passion for building modern, intelligent, and user-friendly web applications.
                </p>
                <p>
                  I'm deeply interested in <span className="text-teal-500 font-semibold">Cybersecurity</span> and <span className="text-violet-400 font-semibold">AI / Machine Learning</span> — from exploring system vulnerabilities to building real-time object detection systems using YOLO models.
                </p>
                <p>
                  Beyond tech, I actively participate in sports and competitive events, where I earned a <span className="font-semibold text-amber-400">State Silver Medal in 100m</span> — a discipline that reflects my drive, consistency, and team spirit.
                </p>
              </div>
            </div>

            {/* Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className={`flex items-start gap-4 p-4 rounded-2xl border ${item.bg} hover:-translate-y-1 transition-transform duration-300`}
                >
                  <div className={`p-2.5 rounded-xl bg-white/10 dark:bg-white/5 ${item.color} flex-shrink-0`}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-500 mb-0.5">{item.label}</p>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="flex items-center gap-4 pt-2">
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 hover:-translate-y-0.5 transition-all duration-300"
              >
                Hire Me <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl glass border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold hover:-translate-y-0.5 transition-all duration-300"
              >
                View Projects
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
