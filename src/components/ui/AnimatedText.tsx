'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
  showCursor?: boolean;
  onComplete?: () => void;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  speed = 100,
  delay = 0,
  showCursor = true,
  onComplete
}) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);

      return () => clearTimeout(timer);
    } else if (!isComplete) {
      setIsComplete(true);
      onComplete?.();
    }
  }, [currentIndex, text, speed, isComplete, onComplete]);

  useEffect(() => {
    if (delay > 0) {
      const delayTimer = setTimeout(() => {
        setCurrentIndex(0);
      }, delay);
      return () => clearTimeout(delayTimer);
    } else {
      setCurrentIndex(0);
    }
  }, [delay]);

  return (
    <span className={className}>
      {displayText}
      {showCursor && (
        <motion.span
          className="inline-block"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
        >
          |
        </motion.span>
      )}
    </span>
  );
};

interface TypewriterEffectProps {
  phrases: string[];
  className?: string;
  speed?: number;
  deleteSpeed?: number;
  delayBetweenPhrases?: number;
}

export const TypewriterEffect: React.FC<TypewriterEffectProps> = ({
  phrases,
  className = '',
  speed = 100,
  deleteSpeed = 50,
  delayBetweenPhrases = 2000
}) => {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[currentPhraseIndex];
    
    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        if (displayText.length < currentPhrase.length) {
          setDisplayText(currentPhrase.slice(0, displayText.length + 1));
        } else {
          // Finished typing, wait then start deleting
          setTimeout(() => setIsDeleting(true), delayBetweenPhrases);
        }
      } else {
        // Deleting
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          // Finished deleting, move to next phrase
          setIsDeleting(false);
          setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
        }
      }
    }, isDeleting ? deleteSpeed : speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentPhraseIndex, phrases, speed, deleteSpeed, delayBetweenPhrases]);

  return (
    <span className={className}>
      {displayText}
      <motion.span
        className="inline-block"
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
      >
        |
      </motion.span>
    </span>
  );
};

interface GlitchTextProps {
  text: string;
  className?: string;
  intensity?: 'low' | 'medium' | 'high';
}

export const GlitchText: React.FC<GlitchTextProps> = ({
  text,
  className = '',
  intensity = 'medium'
}) => {
  const intensitySettings = {
    low: { duration: 2, glitchChance: 0.1 },
    medium: { duration: 1.5, glitchChance: 0.2 },
    high: { duration: 1, glitchChance: 0.3 }
  };

  const settings = intensitySettings[intensity];

  return (
    <motion.span
      className={`${className} relative inline-block`}
      animate={{
        textShadow: [
          '0 0 0 transparent',
          '2px 0 0 #ff0000, -2px 0 0 #00ffff',
          '0 0 0 transparent'
        ]
      }}
      transition={{
        duration: settings.duration,
        repeat: Infinity,
        repeatType: "reverse"
      }}
    >
      {text}
      
      {/* Glitch overlay */}
      <motion.span
        className="absolute top-0 left-0 text-red-500 opacity-70"
        animate={{
          x: [0, 2, 0, -1, 0],
          opacity: [0, 0.7, 0, 0.5, 0]
        }}
        transition={{
          duration: settings.duration * 0.1,
          repeat: Infinity,
          repeatDelay: Math.random() * 2
        }}
      >
        {text}
      </motion.span>
      
      <motion.span
        className="absolute top-0 left-0 text-cyan-500 opacity-70"
        animate={{
          x: [0, -2, 0, 1, 0],
          opacity: [0, 0.7, 0, 0.5, 0]
        }}
        transition={{
          duration: settings.duration * 0.1,
          repeat: Infinity,
          repeatDelay: Math.random() * 2 + 0.5
        }}
      >
        {text}
      </motion.span>
    </motion.span>
  );
};

interface WaveTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export const WaveText: React.FC<WaveTextProps> = ({
  text,
  className = '',
  delay = 0.1
}) => {
  return (
    <span className={className}>
      {text.split('').map((char, index) => (
        <motion.span
          key={index}
          className="inline-block"
          animate={{
            y: [0, -10, 0]
          }}
          transition={{
            duration: 0.6,
            delay: index * delay,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
};
