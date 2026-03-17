import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ExternalLink, Lock } from 'lucide-react';

const certificatesData = [
  {
    id: 1,
    title: "React Bootcamp",
    organization: "LetsUpgrade",
    date: "16–18 Feb 2026",
    description: "Successfully completed an intensive 3-Day React Bootcamp, building real-world projects with modern React patterns.",
    category: "Frontend",
    gradient: "from-blue-500 to-cyan-400",
    glow: "rgba(59,130,246,0.25)",
    pdf: "/certificates/react-bootcamp.pdf",
  },
  {
    id: 2,
    title: "SQL Bootcamp",
    organization: "LetsUpgrade",
    date: "9–11 Mar 2026",
    description: "Successfully completed an intensive 3-Day SQL Bootcamp covering queries, joins, aggregations and database design.",
    category: "Database",
    gradient: "from-amber-400 to-orange-500",
    glow: "rgba(251,191,36,0.25)",
    pdf: "/certificates/sql-bootcamp.pdf",
  },
  {
    id: 3,
    title: "Digital Literacy & Cyber Safety",
    organization: "YuWaah! / UNICEF",
    date: "Feb 2026",
    description: "Completed with 92.5%, focusing on building a secure digital footprint and advanced threat mitigation strategies.",
    category: "Security",
    gradient: "from-emerald-400 to-teal-500",
    glow: "rgba(52,211,153,0.25)",
    pdf: "/certificates/Digital Literacy and Cyber Safety.pdf",
  },
  {
    id: 4,
    title: "Design Fundamentals with AI",
    organization: "Adobe / YuWaah!",
    date: "Feb 2026",
    description: "Mastered bridging the gap between AI generation and modern UX design principles with a score of 97.5%.",
    category: "Design",
    gradient: "from-purple-500 to-pink-500",
    glow: "rgba(168,85,247,0.25)",
    pdf: "/certificates/Design Fundamentals with AI.pdf",
  },
  {
    id: 5,
    title: "Employability Skills Foundation",
    organization: "YuWaah! / UNICEF / Wadhwani",
    date: "10 Feb 2026",
    description: "Successfully completed the foundation course with 90% score, demonstrating proficiency in core workplace skills.",
    category: "Soft Skills",
    gradient: "from-indigo-400 to-blue-600",
    glow: "rgba(99,102,241,0.25)",
    pdf: "/certificates/Employability Skills Founda on Course.pdf",
  },
  {
    id: 6,
    title: "Ethical Hacking Intern",
    organization: "EduSkills Academy",
    date: "02 Mar 2026",
    description: "Completed a 10-week internship covering Kali Linux, Vulnerability Assessment, Network Essentials, and Web Application Penetration Testing.",
    category: "Security",
    gradient: "from-rose-500 to-red-500",
    glow: "rgba(244,63,94,0.25)",
    pdf: "/certificates/eduskills.pdf",
  },
  {
    id: 7,
    title: "Cybersecurity Workshop",
    organization: "IIT Kanpur",
    date: "2024",
    description: "Participated in an intensive workshop covering essential threat models, defense strategies and real-world cybersecurity scenarios.",
    category: "Security",
    gradient: "from-orange-400 to-rose-500",
    glow: "rgba(251,146,60,0.25)",
    pdf: null,
  },
];

const categoryIcon = {
  Frontend: "⚛️",
  Database: "🗄️",
  Security: "🔐",
  Design: "🎨",
  "Soft Skills": "🧠",
};

const Certificates = () => {
  return (
    <section id="certificates" className="py-24 w-full relative overflow-hidden">
      {/* Subtle background blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-bold uppercase tracking-widest rounded-full border border-teal-500/30 text-teal-400 bg-teal-500/10">
            Certified Excellence
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">Certificates</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-base">
            A showcase of my verified upskilling and professional growth across design, engineering, and cybersecurity.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certificatesData.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl overflow-hidden border border-slate-700/40 bg-slate-900/60 backdrop-blur-sm flex flex-col"
              style={{ boxShadow: `0 0 0 0 ${cert.glow}` }}
            >
              {/* Hover glow border */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ boxShadow: `inset 0 0 0 1px ${cert.glow}, 0 8px 40px ${cert.glow}` }}
              />

              {/* Top accent gradient line */}
              <div className={`h-1 w-full bg-gradient-to-r ${cert.gradient} flex-shrink-0`} />

              {/* Card body */}
              <div className="p-6 flex flex-col gap-4 flex-1 relative z-10">

                {/* Top row: badge + icon + link */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg leading-none">{categoryIcon[cert.category] || "📄"}</span>
                    <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-gradient-to-r ${cert.gradient} text-white shadow-sm`}>
                      {cert.category}
                    </span>
                  </div>

                  {cert.pdf ? (
                    <motion.a
                      href={cert.pdf}
                      target="_blank"
                      rel="noreferrer"
                      title="View Certificate"
                      whileHover={{ scale: 1.15, rotate: 10 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-teal-400 transition-colors"
                    >
                      <ExternalLink size={15} />
                      <span className="hidden sm:inline">View</span>
                    </motion.a>
                  ) : (
                    <div title="Certificate coming soon" className="flex items-center gap-1.5 text-xs text-slate-600 cursor-not-allowed select-none">
                      <Lock size={14} />
                      <span className="hidden sm:inline">Soon</span>
                    </div>
                  )}
                </div>

                {/* Certificate number */}
                <div className={`text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br ${cert.gradient} opacity-20 group-hover:opacity-30 transition-opacity leading-none select-none`}>
                  {String(cert.id).padStart(2, '0')}
                </div>

                {/* Text content */}
                <div className="flex flex-col gap-2 mt-auto">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                    <ShieldCheck size={13} className="text-teal-500 flex-shrink-0" />
                    <span>{cert.organization}</span>
                    <span className="text-slate-600">•</span>
                    <span>{cert.date}</span>
                  </div>

                  <h3 className="text-lg font-extrabold text-white tracking-tight leading-snug">
                    {cert.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                {/* Bottom CTA */}
                {cert.pdf && (
                  <a
                    href={cert.pdf}
                    target="_blank"
                    rel="noreferrer"
                    className={`mt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-lg bg-gradient-to-r ${cert.gradient} text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-fit shadow-lg`}
                  >
                    <ExternalLink size={13} />
                    Open Certificate
                  </a>
                )}
                {!cert.pdf && (
                  <div className="mt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-lg border border-slate-700 text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-fit cursor-not-allowed">
                    <Lock size={13} />
                    Coming Soon
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-slate-600 text-sm mt-10"
        >
          🔒 Cybersecurity Workshop certificate will be added soon.
        </motion.p>

      </div>
    </section>
  );
};

export default Certificates;
