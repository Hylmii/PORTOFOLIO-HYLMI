'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface DevOpsIconsProps {
  section?: 'hero' | 'about' | 'skills' | 'portfolio' | 'experience' | 'contact';
  size?: 'sm' | 'md' | 'lg';
}

// Deterministic pseudo-random number generator to avoid hydration mismatch
const seededRandom = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

// Helper function to get fixed decimal places
const toFixed = (num: number, decimals: number = 4) => {
  return parseFloat(num.toFixed(decimals));
};

export const DevOpsIcons: React.FC<DevOpsIconsProps> = ({ 
  section = 'hero', 
  size = 'md' 
}) => {
  const [icons, setIcons] = useState<string[]>([]);

  const iconSets = {
    hero: ['⚙️', '🚀', '🔧', '📊', '🌐', '⚡', '🔒', '📡'],
    about: ['💡', '🎯', '🔍', '📈', '🛠️', '⭐', '🎨', '🔮'],
    skills: ['💻', '🐳', '☁️', '🔗', '📱', '🤖', '🧠', '⚡'],
    portfolio: ['🎪', '🎮', '🎭', '🎨', '🎸', '🎯', '🎰', '🎲'],
    experience: ['🏢', '👔', '📋', '📊', '💼', '🏆', '📈', '⭐'],
    contact: ['📧', '📱', '🌍', '💬', '🤝', '📞', '✉️', '🔗']
  };

  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl'
  };

  useEffect(() => {
    setIcons(iconSets[section]);
  }, [section]);

  const floatingVariants = {
    floating: {
      y: [0, -10, 0],
      rotate: [0, 5, -5, 0],
      scale: [1, 1.1, 1]
    }
  };

  const orbitVariants = {
    orbit: {
      rotate: [0, 360]
    }
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Main floating icons */}
      {icons.map((icon, index) => (
        <motion.div
          key={`${section}-icon-${index}`}
          className={`absolute ${sizeClasses[size]} select-none opacity-60 hover:opacity-90 transition-opacity`}
          style={{
            left: `${15 + (index % 4) * 20}%`,
            top: `${toFixed(10 + Math.floor(index / 4) * 25 + seededRandom(index * 123.456) * 10)}%`,
            zIndex: 1
          }}
          variants={floatingVariants}
          animate="floating"
          transition={{
            duration: toFixed(3 + seededRandom(index * 789.123) * 2),
            delay: index * 0.3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          whileHover={{
            scale: 1.3,
            rotate: 360,
            transition: { duration: 0.3 }
          }}
        >
          {icon}
        </motion.div>
      ))}

      {/* Orbiting mini icons */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={`orbit-${i}`}
          className="absolute"
          style={{
            left: `${25 + i * 25}%`,
            top: `${30 + i * 10}%`,
            width: '60px',
            height: '60px'
          }}
        >
          <motion.div
            className="absolute text-sm opacity-30"
            style={{
              left: '30px',
              top: '0px'
            }}
            variants={orbitVariants}
            animate="orbit"
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {icons[i % icons.length]}
          </motion.div>
        </motion.div>
      ))}

      {/* Pulsing background icons */}
      {icons.slice(0, 3).map((icon, index) => (
        <motion.div
          key={`pulse-${index}`}
          className="absolute text-6xl opacity-10 select-none"
          style={{
            left: `${70 + index * 10}%`,
            top: `${60 + index * 15}%`,
            zIndex: 0
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.15, 0.05],
            rotate: [0, 10, -10, 0]
          }}
          transition={{
            duration: 4 + index,
            delay: index * 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {icon}
        </motion.div>
      ))}

      {/* Shooting icons */}
      {[...Array(2)].map((_, i) => (
        <motion.div
          key={`shooting-${i}`}
          className="absolute text-lg opacity-40"
          style={{
            left: '-50px',
            top: `${20 + i * 40}%`
          }}
          animate={{
            x: ['0vw', '110vw'],
            rotate: [0, 360],
            opacity: [0, 0.6, 0]
          }}
          transition={{
            duration: 5,
            delay: i * 3 + 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {icons[i % icons.length]}
        </motion.div>
      ))}

      {/* Interactive cluster */}
      <div 
        className="absolute"
        style={{
          right: '10%',
          top: '20%',
          width: '100px',
          height: '100px'
        }}
      >
        {icons.slice(0, 4).map((icon, index) => (
          <motion.div
            key={`cluster-${index}`}
            className="absolute text-xl opacity-50 cursor-pointer"
            style={{
              left: `${toFixed(Math.cos(index * Math.PI / 2) * 30 + 35)}px`,
              top: `${toFixed(Math.sin(index * Math.PI / 2) * 30 + 35)}px`
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 6,
              delay: index * 0.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            whileHover={{
              scale: 1.5,
              opacity: 1,
              transition: { duration: 0.2 }
            }}
          >
            {icon}
          </motion.div>
        ))}
      </div>

      {/* Sparkle trail */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`sparkle-trail-${i}`}
          className="absolute text-yellow-400 opacity-60"
          style={{
            left: `${10 + i * 15}%`,
            top: `${toFixed(80 + Math.sin(i) * 10)}%`
          }}
          animate={{
            scale: [0, 1, 0],
            rotate: [0, 180, 360],
            opacity: [0, 0.8, 0]
          }}
          transition={{
            duration: 1.5,
            delay: i * 0.2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          ✨
        </motion.div>
      ))}
    </div>
  );
};
