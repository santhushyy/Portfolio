"use client";

import { motion } from "framer-motion";
import { Terminal, Code2 } from "lucide-react";
import { useState, useEffect } from "react";

export default function CurrentlyBuilding() {
  const [logs, setLogs] = useState<string[]>([]);
  const dummyLogs = [
    "[SYS] Initializing NLP models...",
    "[SYS] Loading weights for AI Policy Summarizer.",
    "[INFO] Parsing document structures.",
    "[WARN] High memory usage detected.",
    "[INFO] Summarization complete.",
    "[SYS] Awaiting input...",
  ];

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setLogs((prev) => {
        const newLogs = [...prev, dummyLogs[index]];
        if (newLogs.length > 5) newLogs.shift();
        return newLogs;
      });
      index = (index + 1) % dummyLogs.length;
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-neonBlue/5 mix-blend-overlay pointer-events-none"></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="flex items-center gap-4 mb-16">
          <motion.div
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]"
          />
          <h2 className="text-3xl md:text-4xl font-bold">Currently <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">Building</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-6 rounded-2xl border-l-4 border-l-red-500 hover:bg-white/5 transition-colors"
            >
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                <Code2 className="text-red-400" size={20} />
                AI Policy Summarizer
              </h3>
              <p className="text-neutral-400 text-sm">
                Processes documents (PDF, DOCX, TXT) and extracts clean text to generate summaries and key insights. Converts insights into structured, scenario-based policy outputs.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass p-6 rounded-2xl border-l-4 border-l-neonBlue hover:bg-white/5 transition-colors"
            >
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                <Code2 className="text-neonBlue" size={20} />
                Comparative Corpus Analysis
              </h3>
              <p className="text-neutral-400 text-sm">
                Comparing tea industry language in research articles vs Reddit comments. Analyzing keywords, frequency, and patterns using corpus tools.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass p-6 rounded-2xl border border-white/10 h-full font-mono text-xs flex flex-col"
          >
            <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-2">
              <Terminal size={16} className="text-neutral-400" />
              <span className="text-neutral-400">build_server.log</span>
            </div>
            <div className="flex-1 space-y-2 text-green-400">
              {logs.map((log, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`${log.includes('WARN') ? 'text-yellow-400' : ''} ${log.includes('INFO') ? 'text-blue-400' : ''}`}
                >
                  {log}
                </motion.div>
              ))}
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="inline-block w-2 h-4 bg-green-400"
              />
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
