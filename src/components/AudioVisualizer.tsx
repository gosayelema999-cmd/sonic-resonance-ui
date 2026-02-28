import React from 'react';
import { motion } from 'framer-motion';

interface AudioVisualizerProps {
  isActive: boolean;
  volume: number;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ isActive, volume }) => {
  const barCount = 15;
  
  return (
    <div className="flex items-end justify-center gap-1 h-32 w-full max-w-md mx-auto px-4">
      {Array.from({ length: barCount }).map((_, i) => (
        <motion.div
          key={i}
          className="bg-primary/80 rounded-t-full w-full"
          initial={{ height: 4 }}
          animate={{
            height: isActive 
              ? [
                  Math.random() * 80 * volume + 10,
                  Math.random() * 100 * volume + 20,
                  Math.random() * 60 * volume + 10
                ]
              : 4,
            opacity: isActive ? 1 : 0.3,
            backgroundColor: isActive ? '#3b82f6' : '#94a3b8'
          }}
          transition={{
            duration: 0.4,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
            delay: i * 0.05
          }}
        />
      ))}
    </div>
  );
};