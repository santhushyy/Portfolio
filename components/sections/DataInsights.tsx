"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const Counter = ({ from, to, duration, suffix = "" }: { from: number; to: number; duration: number, suffix?: string }) => {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-100px" });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (!inView) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * (to - from) + from));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [inView, from, to, duration]);

  return <span ref={nodeRef}>{count}{suffix}</span>;
};

export default function DataInsights() {
  const tools = [
    { name: "Python", level: 95 },
    { name: "SQL", level: 90 },
    { name: "R", level: 85 },
    { name: "Power BI", level: 88 },
    { name: "TensorFlow", level: 75 },
    { name: "Pandas/NumPy", level: 95 },
  ];

  return (
    <section className="py-24 relative" id="insights">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Data <span className="text-neonBlue">Insights</span> About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neonBlue to-neonGreen rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Stats side */}
          <div className="space-y-8">
            <div className="glass p-8 rounded-2xl border border-white/5 hover:border-neonBlue/30 transition-colors">
              <h3 className="text-neutral-400 font-mono text-sm mb-2">Transactions Analyzed</h3>
              <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-400">
                <Counter from={0} to={500} duration={2} suffix="K+" />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="glass p-6 rounded-2xl border border-white/5 hover:border-neonGreen/30 transition-colors">
                <h3 className="text-neutral-400 font-mono text-sm mb-2">Olympic Records</h3>
                <div className="text-3xl font-bold text-neonGreen">
                  <Counter from={0} to={41} duration={2} suffix="K+" />
                </div>
              </div>
              <div className="glass p-6 rounded-2xl border border-white/5 hover:border-neonBlue/30 transition-colors">
                <h3 className="text-neutral-400 font-mono text-sm mb-2">EPC Records</h3>
                <div className="text-3xl font-bold text-neonBlue">
                  <Counter from={0} to={356} duration={2.5} suffix="K+" />
                </div>
              </div>
            </div>
          </div>

          {/* Tools side */}
          <div className="glass p-8 rounded-2xl border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="text-neonBlue">{'//'}</span> Preferred Tools
            </h3>
            
            <div className="space-y-5">
              {tools.map((tool, i) => (
                <div key={tool.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-mono text-neutral-300">{tool.name}</span>
                    <span className="text-neonBlue">{tool.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-neutral-800 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-blue-600 to-neonBlue"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${tool.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
