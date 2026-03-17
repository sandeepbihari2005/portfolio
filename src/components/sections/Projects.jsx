import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tilt } from 'react-tilt';
import { Github, ExternalLink } from 'lucide-react';

const projectsData = [
  {
    id: 1,
    title: "Portfolio Website",
    category: "Web Apps",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop",
    description: "A modern personal portfolio built using Next.js and Tailwind CSS with smooth animations and responsive design.",
    tech: ["Next.js", "Tailwind CSS", "TypeScript"],
    github: "https://github.com/sandeepbihari2005/my-portfolio",
    live: "https://sandeepbihari-portfolio.vercel.app/"
  },
  {
    id: 2,
    title: "Lost and Found System",
    category: "Full Stack",
    image: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?q=80&w=800&auto=format&fit=crop",
    description: "A comprehensive platform helping users report and find lost or found items. Features a modern map integration utilizing Leaflet for precise location marking.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Leaflet"],
    github: "https://github.com/sandeepbihari2005/lost-found-system",
    live: "#"
  },
  {
    id: 3,
    title: "Real-time Object Detection",
    category: "AI Projects",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop",
    description: "Advanced object detection application utilizing YOLO models for real-time identification. Includes a Next.js web frontend and optimized Python FastAPI backend.",
    tech: ["Next.js", "Python", "FastAPI", "YOLO", "OpenCV"],
    github: "https://github.com/sandeepbihari2005/Real-time-object-detection",
    live: "#"
  },
  {
    id: 4,
    title: "Movie Ticket Booking System",
    category: "Full Stack",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800&auto=format&fit=crop",
    description: "A web-based movie ticket booking system that allows users to browse movies, select seats, and book tickets with a clean interface.",
    tech: ["Express.js", "Node.js", "MongoDB Atlas"],
    github: "https://github.com/sandeepbihari2005",
    live: "#"
  },
  {
    id: 5,
    title: "AI Galaxy",
    category: "AI Projects",
    image: "/ai-galaxy.png",
    description: "A central hub to explore the universe of Artificial Intelligence tools in one place. Covers AI Chatbots, Coding Assistants, Image Generators, Video Tools, Productivity Tools, and Research Tools — perfect for students, developers, and researchers.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/sandeepbihari2005/AI-Galaxy",
    live: "https://github.com/sandeepbihari2005/AI-Galaxy"
  }
];

const categories = ["All", "Web Apps", "Full Stack", "AI Projects"];

const ProjectCard = ({ project }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
    >
      <Tilt options={{ max: 15, scale: 1.02, speed: 400 }} className="h-full">
        <div className="card-gradient rounded-2xl overflow-hidden h-full flex flex-col group border border-slate-200 dark:border-slate-800">
          
          <div className="relative h-48 sm:h-56 overflow-hidden">
            <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
            />
            {/* Hover actions */}
            <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center gap-4 backdrop-blur-sm">
              <a href={project.github} target="_blank" rel="noopener noreferrer" 
                 className="p-3 bg-white/10 hover:bg-teal-500 rounded-full text-white transition-colors">
                <Github size={20} />
              </a>
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                 className="p-3 bg-white/10 hover:bg-teal-500 rounded-full text-white transition-colors">
                <ExternalLink size={20} />
              </a>
            </div>
          </div>

          <div className="p-6 flex-1 flex flex-col">
            <div className="text-teal-500 dark:text-teal-400 text-xs font-bold uppercase tracking-wider mb-2">
              {project.category}
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">
              {project.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 flex-1">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mt-auto">
              {project.tech.map((tech, idx) => (
                <span key={idx} className="text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState("All");

  const filteredProjects = filter === "All" 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 w-full relative">
      <div className="container mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">Featured <span className="text-teal-500">Projects</span></h2>
          <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full mb-8"></div>
          
          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === cat 
                    ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30' 
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;
