import React, { Suspense, lazy } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// Eagerly loaded components (above the fold)
import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import Footer from './components/Footer';
import ParticlesBackground from './components/ui/ParticlesBackground';
import AskSandeepAI from './components/ai/AskSandeepAI';

// Lazy loaded components (below the fold)
const About = lazy(() => import('./components/sections/About'));
const Skills = lazy(() => import('./components/sections/Skills'));
const Projects = lazy(() => import('./components/sections/Projects'));
const Experience = lazy(() => import('./components/sections/Experience'));
const Certificates = lazy(() => import('./components/sections/Certificates'));
const GithubStats = lazy(() => import('./components/sections/GithubStats'));
const Contact = lazy(() => import('./components/sections/Contact'));

function App() {
  // Highlighting scroll progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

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

      {/* Floating Ask Sandeep AI Assistant */}
      <AskSandeepAI />
    </div>
  );
}

export default App;
