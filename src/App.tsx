import React from 'react';
import { 
  Play, 
  Square, 
  Plus, 
  Minus, 
  Volume2, 
  Volume1, 
  VolumeX, 
  Activity,
  Music4
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSoundEngine } from './hooks/useSoundEngine';
import { AudioVisualizer } from './components/AudioVisualizer';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Utility for Tailwind class merging */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const App: React.FC = () => {
  const { isPlaying, volume, toggleSound, adjustVolume } = useSoundEngine();

  const volumePercentage = Math.round(volume * 100);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 font-sans text-slate-900">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-2xl mb-4 text-blue-600">
          <Music4 size={32} />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-800 mb-2">
          የድምፅ መቆጣጠሪያ
        </h1>
        <p className="text-slate-500 font-medium">
          ከፍተኛና የማይቆራረጥ ድምፅ
        </p>
      </motion.div>

      {/* Main Control Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-sm bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/60 p-8 border border-slate-100"
      >
        {/* Visualizer Area */}
        <div className="mb-8 overflow-hidden rounded-2xl bg-slate-50/50 py-6 border border-slate-100">
          <AudioVisualizer isActive={isPlaying} volume={volume} />
        </div>

        {/* Play/Stop Button */}
        <div className="flex justify-center mb-10">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleSound}
            className={cn(
              "w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg",
              isPlaying 
                ? "bg-red-500 hover:bg-red-600 text-white shadow-red-200" 
                : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200"
            )}
            aria-label={isPlaying ? "ድምፅ አቁም" : "ድምፅ ጀምር"}
          >
            {isPlaying ? (
              <Square size={36} fill="currentColor" />
            ) : (
              <Play size={36} fill="currentColor" className="ml-1" />
            )}
          </motion.button>
        </div>

        {/* Volume Controls */}
        <div className="space-y-6">
          <div className="flex items-center justify-between text-slate-600 px-2">
            <div className="flex items-center gap-2">
              {volume === 0 ? <VolumeX size={18} /> : volume < 0.5 ? <Volume1 size={18} /> : <Volume2 size={18} />}
              <span className="text-sm font-semibold">የድምፅ መጠን</span>
            </div>
            <span className="text-sm font-bold bg-slate-100 px-2 py-1 rounded-md min-w-[3rem] text-center">
              {volumePercentage}%
            </span>
          </div>

          <div className="flex items-center gap-4">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => adjustVolume(-0.1)}
              className="p-4 rounded-2xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
              aria-label="ድምፅ ቀንስ"
            >
              <Minus size={24} />
            </motion.button>

            {/* Visual Volume Bar */}
            <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden relative">
              <motion.div 
                className="absolute left-0 top-0 h-full bg-blue-500"
                initial={{ width: '50%' }}
                animate={{ width: `${volumePercentage}%` }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            </div>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => adjustVolume(0.1)}
              className="p-4 rounded-2xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
              aria-label="ድምፅ ጨምር"
            >
              <Plus size={24} />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Status Footer */}
      <AnimatePresence>
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="mt-8 flex items-center gap-2 text-blue-600 bg-blue-50 px-4 py-2 rounded-full border border-blue-100 shadow-sm"
          >
            <Activity size={16} className="animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider">ድምፅ እየወጣ ነው...</span>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="mt-auto pt-8 text-slate-400 text-xs">
        &copy; {new Date().getFullYear()} የድምፅ መቆጣጠሪያ መተግበሪያ
      </div>
    </div>
  );
};

export default App;