"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Hero() {
  const [text, setText] = useState("");
  const fullText = "Turning Data into Decisions";
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + fullText[index]);
        setIndex((prev) => prev + 1);
      }, 50);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20" id="about">
      {/* Background Particles placeholder */}
      <div className="absolute inset-0 z-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-neonBlue rounded-full"
            initial={{
              x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 1000),
              opacity: Math.random() * 0.5 + 0.1,
            }}
            animate={{
              y: [null, Math.random() * -100],
              opacity: [null, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 z-10 max-w-6xl">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          
          <div className="flex-1 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-neonBlue font-mono text-sm uppercase tracking-[0.2em] mb-2">
                Applied Data Science Undergraduate
              </h2>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 relative">
                <span className="text-glow">Santhushi</span><br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neonBlue to-neonGreen text-glow-green">
                  Ekanayake
                </span>
              </h1>
              
              <div className="h-10 text-xl md:text-2xl font-light text-neutral-300 flex items-center font-mono">
                &gt; {text}
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="inline-block w-3 h-6 bg-neonBlue ml-1"
                />
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-neutral-400 max-w-lg leading-relaxed text-lg"
            >
              Analyzed <strong className="text-white">500K+ records</strong>. Built ML models with real impact. Combining statistical analysis with powerful visualization to solve complex problems.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="flex items-center gap-4 pt-4"
            >
              <a
                href="#projects"
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full font-medium text-white shadow-[0_0_20px_rgba(0,243,255,0.3)] hover:shadow-[0_0_30px_rgba(0,243,255,0.6)] transition-all hover:scale-105"
              >
                Explore Work
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex-1 flex justify-center relative"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Animated Glow Border */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-neonBlue to-neonGreen blur-2xl opacity-40 animate-pulse"></div>
              
              {/* Profile Image */}
              <div className="relative w-full h-full rounded-full border-2 border-neonBlue/50 p-2 glass overflow-hidden flex items-center justify-center">
                {/* Fallback to text if image fails to load, but we use the generated one */}
                <img 
                  src="/profile.png" 
                  alt="Santhushi Ekanayake" 
                  className="w-full h-full object-cover rounded-full mix-blend-screen"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    e.currentTarget.parentElement!.innerHTML = '<span class="text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-tr from-neonBlue to-neonGreen">SE</span>';
                  }}
                />
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 -left-10 glass px-4 py-2 rounded-lg border border-white/10 text-xs font-mono text-neonGreen shadow-[0_0_15px_rgba(0,255,157,0.2)]"
              >
                99.8% Model Accuracy
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 -right-8 glass px-4 py-2 rounded-lg border border-white/10 text-xs font-mono text-neonBlue shadow-[0_0_15px_rgba(0,243,255,0.2)]"
              >
                500K+ Data Points
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
