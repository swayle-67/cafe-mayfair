import { motion } from 'motion/react';

export default function SteamEffect() {
  return (
    <div className="absolute bottom-0 left-0 w-full h-1/2 steam-effect flex justify-around pointer-events-none z-0">
      <motion.div 
        animate={{ y: [0, -20, 0], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="w-1/3 h-full bg-gradient-to-t from-white/20 to-transparent transform -skew-x-12 translate-y-12"
      />
      <motion.div 
        animate={{ y: [0, -30, 0], opacity: [0.05, 0.15, 0.05] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        className="w-1/4 h-full bg-gradient-to-t from-white/10 to-transparent transform skew-x-6 translate-y-20"
      />
      <motion.div 
        animate={{ y: [0, -25, 0], opacity: [0.08, 0.18, 0.08] }}
        transition={{ duration: 4.5, repeat: Infinity, delay: 0.5 }}
        className="w-1/3 h-full bg-gradient-to-t from-white/15 to-transparent transform -skew-x-3 translate-y-16"
      />
    </div>
  );
}
