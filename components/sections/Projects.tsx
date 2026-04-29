"use client";

import { motion } from "framer-motion";
import { ExternalLink, Database, Activity, Map, BarChart3, Lock } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Olympic Gold Rush",
      icon: <BarChart3 className="text-neonBlue" size={24} />,
      problem: "Analyzing historical Olympic medal data across nations.",
      approach: "SQL queries for data extraction, Power BI for interactive visualizations.",
      impact: "Visualized 41K+ medals, uncovering key insights like USA's 6.72% win rate.",
      tech: ["SQL", "Power BI", "Data Analysis"],
    },
    {
      title: "Online Shopper Intention",
      icon: <Activity className="text-neonGreen" size={24} />,
      problem: "Segmenting 12,330 shoppers and predicting purchase intent.",
      approach: "K-Means, DBSCAN clustering, and KNN/Naive Bayes modeling in R.",
      impact: "Evaluated highly accurate models using ROC-AUC metrics.",
      tech: ["R", "Clustering", "KNN", "Naive Bayes"],
    },
    {
      title: "Mining Global Sales Patterns",
      icon: <Database className="text-blue-400" size={24} />,
      problem: "Identifying purchasing patterns in large-scale sales data.",
      approach: "Association rule mining and data visualization in R.",
      impact: "Delivered actionable insights improving strategic marketing decisions.",
      tech: ["R", "Data Mining", "Data Cleaning"],
    },
    {
      title: "Yorkshire Crime Safety Analysis",
      icon: <Map className="text-red-400" size={24} />,
      problem: "Finding patterns in temporal and spatial crime data.",
      approach: "Applied Apriori algorithm on 500K+ transactions.",
      impact: "Generated 150+ association rules for recommendation strategies.",
      tech: ["Python", "Apriori", "Clustering"],
    },
  ];

  return (
    <section className="py-24 bg-neutral-900/30" id="projects">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Featured <span className="text-neonGreen">Work</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neonGreen to-teal-500 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02, rotateY: 2, rotateX: -2 }}
              className="glass p-8 rounded-2xl border border-white/5 hover:border-neonBlue/50 transition-all duration-300 group cursor-pointer relative overflow-hidden"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Subtle hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-neonBlue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="p-3 bg-black/50 rounded-xl border border-white/10">
                  {project.icon}
                </div>
                <a href="#" className="text-neutral-500 hover:text-neonBlue transition-colors">
                  <ExternalLink size={20} />
                </a>
              </div>

              <h3 className="text-2xl font-bold mb-4 group-hover:text-glow transition-all relative z-10">
                {project.title}
              </h3>
              
              <div className="space-y-3 mb-6 text-sm text-neutral-300 relative z-10">
                <p><span className="text-neutral-500 font-mono">Problem:</span> {project.problem}</p>
                <p><span className="text-neutral-500 font-mono">Approach:</span> {project.approach}</p>
                <p><span className="text-neonGreen font-mono">Impact:</span> {project.impact}</p>
              </div>

              <div className="flex flex-wrap gap-2 relative z-10">
                {project.tech.map((t) => (
                  <span key={t} className="px-3 py-1 text-xs font-mono bg-blue-900/30 text-blue-300 rounded-full border border-blue-800/50">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
