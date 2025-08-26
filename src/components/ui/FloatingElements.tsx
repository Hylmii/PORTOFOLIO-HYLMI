'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface FloatingElement {
  id: number;
  x: number;
  y: number;
  element: string;
  size: number;
  duration: number;
  delay: number;
  xOffset: number;
}

interface FloatingElementsProps {
  count?: number;
  type?: 'tech' | 'shapes' | 'numbers' | 'mixed';
  intensity?: 'low' | 'medium' | 'high';
}

// Deterministic random functions to prevent hydration mismatch
let seed = 12345;
const seededRandom = () => {
  seed = (seed * 9301 + 49297) % 233280;
  return seed / 233280;
};

const seededRandomInt = (min: number, max: number) => {
  return Math.floor(seededRandom() * (max - min + 1)) + min;
};

const toFixed = (num: number, decimals: number = 4) => {
  return parseFloat(num.toFixed(decimals));
};

export const FloatingElements: React.FC<FloatingElementsProps> = ({ 
  count = 10, 
  type = 'mixed', 
  intensity = 'medium' 
}) => {
  const [elements, setElements] = useState<FloatingElement[]>([]);

  const elementSets = {
    tech: ['⚙️', '🔧', '💻', '🌐', '⚡', '🚀', '🔒', '📡', '🤖', '🔗'],
    shapes: ['◆', '◇', '●', '○', '▲', '△', '■', '□', '★', '☆'],
    numbers: ['0', '1', '01', '10', '001', '101', '110', '011', '100', '111'],
    mixed: ['⚙️', '◆', '0', '💻', '○', '1', '🚀', '▲', '10', '⚡']
  };

  const intensitySettings = {
    low: { speed: 0.5, opacity: 0.3 },
    medium: { speed: 1, opacity: 0.5 },
    high: { speed: 1.5, opacity: 0.7 }
  };

  useEffect(() => {
    // Reset seed for consistent results
    seed = 12345;
    const newElements: FloatingElement[] = [];
    const elementSet = elementSets[type];
    const settings = intensitySettings[intensity];
    
    for (let i = 0; i < count; i++) {
      newElements.push({
        id: i,
        x: toFixed(seededRandom() * 100),
        y: toFixed(seededRandom() * 100),
        element: elementSet[seededRandomInt(0, elementSet.length - 1)],
        size: toFixed(seededRandom() * 20 + 10),
        duration: toFixed((seededRandom() * 4 + 4) / settings.speed),
        delay: toFixed(seededRandom() * 2),
        xOffset: toFixed(seededRandom() * 30 - 15)
      });
    }
    setElements(newElements);
  }, [count, type, intensity]);

  const settings = intensitySettings[intensity];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {elements.map((element) => (
        <motion.div
          key={element.id}
          className="absolute select-none font-mono"
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
            fontSize: `${element.size}px`,
            opacity: settings.opacity,
            color: type === 'numbers' ? '#10b981' : 
                   type === 'shapes' ? '#3b82f6' : 
                   type === 'tech' ? '#f59e0b' : '#8b5cf6'
          }}
          animate={{
            y: [0, -50, 0],
            x: [0, element.xOffset, 0],
            rotate: [0, 360],
            scale: [1, 1.2, 1],
            opacity: [settings.opacity, settings.opacity * 1.5, settings.opacity]
          }}
          transition={{
            duration: element.duration,
            delay: element.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {element.element}
        </motion.div>
      ))}
      
      {/* Additional sparkle effects */}
      {type === 'tech' && (() => {
        // Pre-calculate all sparkle positions for consistent SSR/client rendering
        seed = 54321; // Use different seed for sparkles
        const sparkles = [];
        for (let i = 0; i < 5; i++) {
          sparkles.push({
            x: toFixed(seededRandom() * 100),
            y: toFixed(seededRandom() * 100),
            delay: toFixed(i * 0.4 + seededRandom() * 2)
          });
        }
        
        return sparkles.map((sparkle, i) => (
          <motion.div
            key={`sparkle-${i}`}
            className="absolute text-yellow-400"
            style={{
              left: `${sparkle.x}%`,
              top: `${sparkle.y}%`,
              fontSize: '16px'
            }}
            animate={{
              scale: [0, 1, 0],
              rotate: [0, 180, 360],
              opacity: [0, 0.8, 0]
            }}
            transition={{
              duration: 2,
              delay: sparkle.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            ✨
          </motion.div>
        ));
      })()}
    </div>
  );
};
