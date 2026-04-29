"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-32 relative" id="contact">
      <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass p-12 md:p-20 rounded-[3rem] border border-neonBlue/30 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-neonBlue/10 to-transparent opacity-50"></div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6 relative z-10">
            Let's Build Something <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neonBlue to-neonGreen text-glow">Data-Driven</span>
          </h2>
          
          <p className="text-neutral-400 text-lg mb-10 max-w-2xl mx-auto relative z-10">
            Open to research collaborations, internships, and exciting data science opportunities. Let's turn your raw data into actionable strategies.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
            <a
              href="mailto:santhushiekanayake@gmail.com"
              className="flex items-center gap-3 px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.4)]"
            >
              <Mail size={20} />
              Contact Me
            </a>
            
            <a
              href="https://github.com/santhushyy"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-transparent border border-white/20 hover:border-neonBlue text-white font-medium rounded-full hover:scale-105 hover:bg-neonBlue/10 hover:shadow-[0_0_20px_rgba(0,243,255,0.2)] transition-all"
            >
              <Github size={20} />
              View GitHub
            </a>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex justify-center gap-6 text-neutral-500 relative z-10">
            <a href="https://www.linkedin.com/in/santhushiekanayake/" target="_blank" rel="noopener noreferrer" className="hover:text-neonBlue transition-colors">
              <Linkedin size={24} />
            </a>
            <a href="https://github.com/santhushyy" target="_blank" rel="noopener noreferrer" className="hover:text-neonBlue transition-colors">
              <Github size={24} />
            </a>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
