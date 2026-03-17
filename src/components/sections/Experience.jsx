import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Award, BookOpen, Calendar } from 'lucide-react';

const timelineData = [
  {
    id: 1,
    type: "experience",
    icon: <Briefcase size={20} />,
    title: "Co-Lead",
    organization: "TechHub",
    date: "March 2026 - Present",
    description: "Leading technical initiatives, organizing developer workshops, and mentoring students in modern web technologies."
  },
  {
    id: 2,
    type: "experience",
    icon: <Briefcase size={20} />,
    title: "Ethical Hacking Intern",
    organization: "EduSkills Academy",
    date: "10 Weeks",
    description: "Focused on network security, social engineering, malware analysis, Kali Linux tools, vulnerability assessment, and web penetration testing."
  },
  {
    id: 2,
    type: "experience",
    icon: <Briefcase size={20} />,
    title: "Vocational Trainee",
    organization: "Rourkela Steel Plant (SAIL)",
    date: "May 2025 - Jun 2025",
    description: "Learned about industrial processes, infrastructure, and environmental management practices."
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 w-full bg-slate-100/50 dark:bg-slate-800/20 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Journey & <span className="text-teal-500">Experience</span></h2>
          <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 md:-ml-0.5 top-0 bottom-0 w-1 bg-gradient-to-b from-teal-500/50 via-teal-500/20 to-transparent rounded-full"></div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {timelineData.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex items-center md:justify-between flex-col md:flex-row ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  
                  {/* Empty space for timeline alignment on desktop */}
                  <div className="hidden md:block md:w-5/12"></div>
                  
                  {/* Center Dot with Icon */}
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center w-9 h-9 rounded-full border-4 border-slate-50 dark:border-slate-900 bg-teal-500 text-white shadow-lg z-10">
                    {item.icon}
                  </div>

                  {/* Content Card */}
                  <div className="w-full pl-12 md:pl-0 md:w-5/12">
                    <div className="card-gradient p-6 rounded-2xl hover:shadow-xl transition-shadow border border-slate-200 dark:border-slate-700/50 relative group">
                      {/* Little triangle pointing to timeline */}
                      <div className={`hidden md:block absolute top-6 w-4 h-4 card-gradient border-t-0 border-l-0 border-slate-200 dark:border-slate-700/50 transform rotate-45 ${isEven ? '-left-2 border-b border-l' : '-right-2 border-t border-r'}`}></div>
                      
                      <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 font-semibold mb-2">
                        <Calendar size={16} />
                        <span className="text-sm">{item.date}</span>
                      </div>
                      <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-1">{item.title}</h3>
                      <h4 className="text-md font-medium text-slate-600 dark:text-slate-400 mb-4">{item.organization}</h4>
                      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;
