"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon, X } from "lucide-react";

export default function TerminalUI() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState<string[]>([
    "Welcome to SE_SYS v1.0.0",
    "Type 'help' for available commands.",
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [output]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    
    let response = "";
    switch (cmd) {
      case "help":
        response = "Commands: about, skills, projects, contact, clear";
        break;
      case "about":
        response = "Santhushi Ekanayake: Applied Data Science Undergraduate.";
        break;
      case "skills":
        response = "Python, R, SQL, TensorFlow, Power BI, Tailwind CSS.";
        break;
      case "projects":
        response = "1. Olympic Gold Rush 2. Online Shopper Classification";
        break;
      case "contact":
        response = "Email: santhushiekanayake@gmail.com";
        break;
      case "clear":
        setOutput([]);
        setInput("");
        return;
      case "":
        return;
      default:
        response = `Command not found: ${cmd}`;
    }

    setOutput((prev) => [...prev, `> ${cmd}`, response]);
    setInput("");
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-neonBlue/10 border border-neonBlue/30 text-neonBlue hover:bg-neonBlue/20 hover:scale-110 transition-all shadow-[0_0_15px_rgba(0,243,255,0.3)] backdrop-blur-md"
        aria-label="Open Terminal"
      >
        <TerminalIcon size={24} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 right-6 w-80 md:w-96 z-50 rounded-lg overflow-hidden border border-neonBlue/30 shadow-[0_0_30px_rgba(0,243,255,0.15)] bg-black/80 backdrop-blur-xl font-mono text-sm"
          >
            <div className="flex justify-between items-center px-4 py-2 bg-white/5 border-b border-white/10">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <span className="text-neutral-400 text-xs tracking-widest">SE_SYS</span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-4 h-64 overflow-y-auto text-green-400 font-medium">
              {output.map((line, i) => (
                <div key={i} className={`mb-1 ${line.startsWith(">") ? "text-neonBlue" : ""}`}>
                  {line}
                </div>
              ))}
              <div ref={endRef} />
              <form onSubmit={handleCommand} className="mt-2 flex items-center">
                <span className="text-neonBlue mr-2">&gt;</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-green-400 caret-neonBlue"
                  autoComplete="off"
                  spellCheck="false"
                />
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
