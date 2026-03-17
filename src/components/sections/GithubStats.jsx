import React from 'react';
import { motion } from 'framer-motion';
import GitHubCalendar from 'react-github-calendar';
import { Star, GitCommit, GitPullRequest, GitMerge } from 'lucide-react';
import { useDarkMode } from '../../hooks/useDarkMode';

const GithubStats = () => {
  // Pass GitHub username here (fallback to an active popular one if you want realistic data on load, or your own)
  const username = "sandeepbihari2005"; 
  const [isDark] = useDarkMode();

  const theme = {
    light: [
      '#ebedf0',
      '#9be9a8',
      '#40c463',
      '#30a14e',
      '#216e39',
    ],
    dark: [
      '#161b22', // Match slate-900 or base dark
      '#0d4429',
      '#006d32',
      '#26a641',
      '#39d353', // GitHub's exact green colors
    ],
  };

  const statCards = [
    { icon: <GitCommit className="text-teal-500" />, count: "500+", label: "Total Commits" },
    { icon: <Star className="text-yellow-400" />, count: "12", label: "Stars Earned" },
    { icon: <GitPullRequest className="text-blue-500" />, count: "45", label: "Pull Requests" },
    { icon: <GitMerge className="text-purple-500" />, count: "30+", label: "Issues Resolved" },
  ];

  return (
    <section className="py-24 w-full relative">
      <div className="container mx-auto px-6 max-w-5xl">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Open Source <span className="text-teal-500">Contributions</span></h2>
          <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            I believe in building publicly and contributing back to the community. Here's a snapshot of my GitHub activity.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {statCards.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="card-gradient p-6 rounded-2xl flex flex-col items-center justify-center border border-slate-200 dark:border-slate-800 text-center"
            >
              <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full mb-4">
                {stat.icon}
              </div>
              <h4 className="text-3xl font-black text-slate-800 dark:text-slate-100 mb-1">{stat.count}</h4>
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">{stat.label}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card-gradient p-8 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 flex justify-center items-center w-full overflow-x-auto no-scrollbar"
        >
          <div className="min-w-[800px] flex justify-center">
             <GitHubCalendar 
              username={username}
              blockSize={14}
              blockMargin={5}
              colorScheme={isDark ? 'dark' : 'light'}
              theme={theme}
              fontSize={14}
              hideColorLegend={false}
              hideTotalCount={false}
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default GithubStats;
