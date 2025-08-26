'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
}

interface BackgroundEffectsProps {
  variant?: 'particles' | 'matrix' | 'circuit' | 'holographic' | 'minimal';
  intensity?: 'low' | 'medium' | 'high';
}

// Deterministic pseudo-random number generator to avoid hydration mismatch
const seededRandom = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

// Helper function to get deterministic integer
const seededRandomInt = (seed: number, max: number) => {
  return Math.floor(seededRandom(seed) * max);
};

// Helper function to get fixed decimal places
const toFixed = (num: number, decimals: number = 4) => {
  return parseFloat(num.toFixed(decimals));
};

export const BackgroundEffects: React.FC<BackgroundEffectsProps> = ({ 
  variant = 'particles', 
  intensity = 'medium' 
}) => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [matrixChars, setMatrixChars] = useState<string[]>([]);

  // Generate particles with deterministic values
  useEffect(() => {
    const particleCount = intensity === 'low' ? 15 : intensity === 'medium' ? 25 : 40;
    const newParticles: Particle[] = [];
    
    for (let i = 0; i < particleCount; i++) {
      const seed1 = i * 123.456;
      const seed2 = i * 789.012;
      const seed3 = i * 345.678;
      const seed4 = i * 901.234;
      const seed5 = i * 567.890;
      const seed6 = i * 123.789;
      
      newParticles.push({
        id: i,
        x: toFixed(seededRandom(seed1) * 100),
        y: toFixed(seededRandom(seed2) * 100),
        size: toFixed(seededRandom(seed3) * 4 + 2),
        color: ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b'][seededRandomInt(seed4, 5)],
        duration: toFixed(seededRandom(seed5) * 3 + 4),
        delay: toFixed(seededRandom(seed6) * 2)
      });
    }
    setParticles(newParticles);

    // Generate matrix characters
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン'.split('');
    setMatrixChars(chars);
  }, [intensity]);

  if (variant === 'particles') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Particles */}
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              background: `radial-gradient(circle, ${particle.color}40 0%, transparent 70%)`,
              boxShadow: `0 0 ${particle.size * 2}px ${particle.color}60`
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, toFixed(seededRandom(particle.id * 654.321) * 20 - 10), 0],
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* Glowing Orbs */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`orb-${i}`}
            className="absolute rounded-full"
            style={{
              left: `${20 + i * 15}%`,
              top: `${20 + i * 10}%`,
              width: `${80 + i * 20}px`,
              height: `${80 + i * 20}px`,
              background: `radial-gradient(circle, ${['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b'][i]}15 0%, transparent 70%)`
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.5, 0.2],
              rotate: [0, 360]
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* Sparkles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            className="absolute text-yellow-400"
            style={{
              left: `${toFixed(seededRandom(i * 111.111) * 100)}%`,
              top: `${toFixed(seededRandom(i * 222.222) * 100)}%`,
              fontSize: '12px'
            }}
            animate={{
              scale: [0, 1, 0],
              rotate: [0, 180, 360],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 2,
              delay: i * 0.3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            ✨
          </motion.div>
        ))}
      </div>
    );
  }

  if (variant === 'matrix') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`matrix-${i}`}
            className="absolute font-mono text-green-400 text-xs opacity-30"
            style={{
              left: `${i * 7}%`,
              top: '-100px'
            }}
            animate={{
              y: ['0vh', '110vh']
            }}
            transition={{
              duration: toFixed(4 + seededRandom(i * 333.333) * 2),
              delay: i * 0.2,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {matrixChars.slice(0, 20).map((char, j) => (
              <div key={j} style={{ marginBottom: '10px' }}>
                {seededRandom((i + j) * 444.444) > 0.5 ? char : seededRandomInt((i + j) * 555.555, 2)}
              </div>
            ))}
          </motion.div>
        ))}
      </div>
    );
  }

  if (variant === 'circuit') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Circuit Lines */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`circuit-${i}`}
            className="absolute"
            style={{
              left: `${i * 12.5}%`,
              top: `${toFixed(seededRandom(i * 666.666) * 100)}%`,
              width: '2px',
              height: `${toFixed(50 + seededRandom(i * 777.777) * 100)}px`,
              background: 'linear-gradient(0deg, transparent, #3b82f640, transparent)'
            }}
            animate={{
              opacity: [0, 1, 0],
              scaleY: [0, 1, 0]
            }}
            transition={{
              duration: 3,
              delay: i * 0.3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* Circuit Nodes */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`node-${i}`}
            className="absolute w-2 h-2 rounded-full border border-blue-400"
            style={{
              left: `${toFixed(seededRandom(i * 888.888) * 100)}%`,
              top: `${toFixed(seededRandom(i * 999.999) * 100)}%`,
              background: 'radial-gradient(circle, #3b82f660 0%, transparent 70%)'
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 1, 0.3]
            }}
            transition={{
              duration: 2,
              delay: i * 0.2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* Data Flow */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`flow-${i}`}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full"
            style={{
              left: `${i * 16}%`,
              top: `${toFixed(50 + seededRandom(i * 123.456) * 20)}%`
            }}
            animate={{
              x: [0, 200, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 4,
              delay: i * 0.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    );
  }

  if (variant === 'holographic') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Holographic Waves */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`wave-${i}`}
            className="absolute w-full h-px"
            style={{
              left: 0,
              top: `${i * 16}%`,
              background: 'linear-gradient(90deg, transparent, #ff008040, #40e0d040, #ff008040, transparent)'
            }}
            animate={{
              x: ['-100%', '100%']
            }}
            transition={{
              duration: 3 + i * 0.5,
              delay: i * 0.3,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}

        {/* Holographic Grid */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 0, 128, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(64, 224, 208, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />

        {/* Glitch Effects */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={`glitch-${i}`}
            className="absolute"
            style={{
              left: `${25 + i * 15}%`,
              top: `${25 + i * 15}%`,
              width: '100px',
              height: '2px',
              background: '#ff0080'
            }}
            animate={{
              scaleX: [0, 1, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 0.1,
              delay: i * 2,
              repeat: Infinity,
              repeatDelay: 4
            }}
          />
        ))}
      </div>
    );
  }

  // Minimal variant
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Subtle floating dots */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`minimal-${i}`}
          className="absolute w-1 h-1 rounded-full bg-blue-400 opacity-20"
          style={{
            left: `${toFixed(seededRandom(i * 789.123) * 100)}%`,
            top: `${toFixed(seededRandom(i * 456.789) * 100)}%`
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{
            duration: toFixed(4 + seededRandom(i * 321.987) * 2),
            delay: i * 0.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
};
