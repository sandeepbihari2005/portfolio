import React, { useState, useEffect, Suspense, lazy } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// Eagerly loaded components (above the fold)
import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import Footer from './components/Footer';
import ParticlesBackground from './components/ui/ParticlesBackground';

// Lazy loaded components (below the fold)
const About = lazy(() => import('./components/sections/About'));
const Skills = lazy(() => import('./components/sections/Skills'));
const Projects = lazy(() => import('./components/sections/Projects'));
const Experience = lazy(() => import('./components/sections/Experience'));
const Certificates = lazy(() => import('./components/sections/Certificates'));
const GithubStats = lazy(() => import('./components/sections/GithubStats'));
const Contact = lazy(() => import('./components/sections/Contact'));

function App() {
  const [loading, setLoading] = useState(true);
  
  // Highlighting scroll progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Smooth loading simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500); // reduced from 1500ms for faster initial appearance
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 dark:bg-slate-900">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="h-16 w-16 border-t-4 border-b-4 border-teal-500 rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-transparent transition-colors duration-300 overflow-x-hidden">
      {/* Interactive Particle Background Element */}
      <ParticlesBackground />
      
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-teal-500 origin-left z-50"
        style={{ scaleX }}
      />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Main Content Sections */}
      <main className="relative z-10 flex flex-col items-center w-full">
        <Hero />
        <Suspense fallback={<div className="h-32 flex items-center justify-center text-teal-500">Loading...</div>}>
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Certificates />
          <GithubStats />
          <Contact />
        </Suspense>
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
