import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
  {
    category: "Frontend",
    skills: [
      { name: "HTML/CSS", level: 95 },
      { name: "JavaScript/TypeScript", level: 85 },
      { name: "React", level: 90 },
      { name: "Next.js", level: 80 },
      { name: "Tailwind CSS", level: 90 },
    ]
  },
  {
    category: "Programming Languages",
    skills: [
      { name: "Python", level: 85 },
      { name: "C", level: 90 },
      { name: "Java", level: 80 },
      { name: "SQL", level: 85 },
    ]
  },
  {
    category: "Backend & Tools",
    skills: [
      { name: "Node.js", level: 80 },
      { name: "MongoDB / MySQL", level: 75 },
      { name: "Git & GitHub", level: 90 },
      { name: "Cybersecurity Basics", level: 70 },
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 w-full bg-slate-100/50 dark:bg-slate-800/20 relative">
      <div className="container mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Technical <span className="text-teal-500">Skills</span></h2>
          <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise, continuously growing through practical application and dedicated learning.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.2 }}
              className="card-gradient rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 group"
            >
              <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-slate-100 group-hover:text-teal-500 transition-colors">
                {category.category}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="w-full">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{skill.name}</span>
                      <span className="text-sm text-teal-600 dark:text-teal-400 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 + (sIdx * 0.1), ease: "easeOut" }}
                        className="bg-gradient-to-r from-teal-400 to-teal-600 h-2.5 rounded-full"
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
