import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-8 mt-12 border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm relative z-10">
      <div className="container mx-auto px-6 flex flex-col items-center justify-center space-y-4">
        
        <div className="flex space-x-6">
          <a href="https://github.com/sandeepbihari2005" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-teal-500 transition-colors">
            <Github className="w-6 h-6" />
          </a>
          <a href="https://www.linkedin.com/in/sandeep-bihari-984b53240" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-teal-500 transition-colors">
            <Linkedin className="w-6 h-6" />
          </a>
          <a href="mailto:sandeepbihari2005@gmail.com" className="text-slate-500 hover:text-teal-500 transition-colors">
            <Mail className="w-6 h-6" />
          </a>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-slate-600 dark:text-slate-400 font-medium"
        >
          <p className="flex items-center justify-center gap-1">
            Built with <Heart className="w-4 h-4 text-red-500 animate-pulse" /> by 
            <span className="text-teal-500 dark:text-teal-400 ml-1">Sandeep Kumar Bihari</span>
          </p>
          <p className="mt-2 text-xs opacity-70">
            &copy; {currentYear} All Rights Reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
