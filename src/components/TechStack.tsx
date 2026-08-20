import React from 'react';
import { motion } from 'framer-motion';

const TechStack: React.FC = () => {
  const technologies = [
    "REACT", "NEXT.JS", "TYPESCRIPT", "NODE.JS", "PYTHON", "AWS", "DOCKER", "FIGMA", "UNREAL ENGINE", "BLENDER",
    "REACT", "NEXT.JS", "TYPESCRIPT", "NODE.JS", "PYTHON", "AWS", "DOCKER", "FIGMA", "UNREAL ENGINE", "BLENDER"
  ];

  return (
    <section className="py-10 bg-black border-y border-white/10 overflow-hidden relative z-20">
      <div className="absolute inset-0 bg-neon-red/5 blur-xl pointer-events-none"></div>
      
      <div className="flex">
        <motion.div 
          className="flex space-x-16 whitespace-nowrap"
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
        >
          {technologies.map((tech, index) => (
            <div key={index} className="flex items-center space-x-4 group">
              <span className="w-2 h-2 bg-gray-700 rounded-full group-hover:bg-neon-red transition-colors duration-300"></span>
              <span className="text-xl md:text-2xl font-bold text-gray-500 group-hover:text-white transition-colors duration-300 tracking-widest font-mono">
                {tech}
              </span>
            </div>
          ))}
        </motion.div>
        
        {/* Duplicate for seamless loop */}
        <motion.div 
          className="flex space-x-16 whitespace-nowrap ml-16"
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
        >
           {technologies.map((tech, index) => (
            <div key={`dup-${index}`} className="flex items-center space-x-4 group">
              <span className="w-2 h-2 bg-gray-700 rounded-full group-hover:bg-neon-red transition-colors duration-300"></span>
              <span className="text-xl md:text-2xl font-bold text-gray-500 group-hover:text-white transition-colors duration-300 tracking-widest font-mono">
                {tech}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;