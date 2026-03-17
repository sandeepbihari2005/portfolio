import React from 'react';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { ArrowRight, Download, Terminal } from 'lucide-react';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen w-full flex items-center justify-center pt-20 relative overflow-hidden">
      
      {/* Decorative Blur Background Blobs */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-teal-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-teal-500/30 text-teal-600 dark:text-teal-400 text-sm font-medium"
        >
          <Terminal size={16} />
          <span>Available for new opportunities</span>
        </motion.div>

        <motion.h1 
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Hi, I am <br className="md:hidden" />
          <span className="text-gradient">Sandeep Kumar Bihari</span>
        </motion.h1>

        <motion.div 
          className="text-xl md:text-3xl font-medium text-slate-600 dark:text-slate-300 mb-8 h-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <span>I'm a </span>
          <span className="text-teal-500 dark:text-teal-400">
            <Typewriter
              words={['Web Developer', 'Cybersecurity Enthusiast', 'AI/ML Explorer', 'B.Tech Student @ GIET']}
              loop={0}
              cursor
              cursorStyle='_'
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </span>
        </motion.div>

        <motion.p 
          className="max-w-2xl text-lg text-slate-500 dark:text-slate-400 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          B.Tech student at GIET University, passionate about building modern web apps, exploring AI/ML, and securing digital systems through cybersecurity.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          <Link to="projects" smooth={true} duration={500}>
            <button className="flex items-center gap-2 px-8 py-4 bg-teal-500 hover:bg-teal-600 text-white rounded-full font-semibold transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-teal-500/30">
              View Projects
              <ArrowRight size={18} />
            </button>
          </Link>
          
          <a href="https://sandeepbihari-portfolio.vercel.app/resume.pdf" target="_blank" rel="noopener noreferrer">
            <button className="flex items-center gap-2 px-8 py-4 glass hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full font-semibold text-slate-800 dark:text-white transition-all transform hover:scale-105">
              Download Resume
              <Download size={18} />
            </button>
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
