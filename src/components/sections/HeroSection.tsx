'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import { Section } from '../ui/Section';
import { personalInfo } from '@/data/portfolio';
import { DevOpsIcons } from '../ui/DevOpsIcons';
import { BackgroundEffects } from '../ui/BackgroundEffects';
import { FloatingElements } from '../ui/FloatingElements';
import { TypewriterEffect } from '../ui/AnimatedText';

export const HeroSection: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  // Pre-defined positions to avoid hydration mismatch
  const iconPositions = [
    { x: 15, y: 20 },
    { x: 85, y: 15 },
    { x: 25, y: 70 },
    { x: 75, y: 65 },
    { x: 45, y: 30 },
    { x: 65, y: 80 },
    { x: 10, y: 50 },
    { x: 90, y: 45 }
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleScrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToPortfolio = () => {
    const element = document.querySelector('#portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Section 
      id="home" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* DevOps Icons Background */}
      <DevOpsIcons section="hero" size="lg" />
      
      {/* Floating Elements */}
      <FloatingElements count={15} type="tech" intensity="high" />
      
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <BackgroundEffects variant="particles" intensity="high" />
      </div>
      
      {/* Animated Cybersecurity Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900">
        {/* Digital grid pattern */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
        
        {/* Floating security icons animation */}
        <div className="absolute inset-0 overflow-hidden">
          {mounted && iconPositions.map((position, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${position.x}%`,
                top: `${position.y}%`
              }}
              initial={{ 
                opacity: 0.1,
                scale: 1
              }}
              animate={{ 
                opacity: [0.1, 0.3, 0.1],
                y: [0, -30, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 3 + (i * 0.3), 
                repeat: Infinity,
                delay: i * 0.5
              }}
            >
              <div className="text-cyan-400 text-2xl">
                {i % 4 === 0 ? '🔒' : i % 4 === 1 ? '🛡️' : i % 4 === 2 ? '🔐' : '🔑'}
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Data stream animation */}
        <div className="absolute top-0 left-0 w-full h-full">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={`stream-${i}`}
              className="absolute h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
              style={{
                left: `${i * 16.67}%`,
                width: '200px',
                top: `${20 + i * 10}%`
              }}
              initial={{ x: -200, opacity: 0 }}
              animate={{ 
                x: ['-200px', '100vw'],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.8,
                ease: "linear"
              }}
            />
          ))}
        </div>
      </div>
      
      {/* Additional overlay for text contrast */}
      <div className="absolute inset-0 bg-black/30" />
      
      {/* Content */}
      <div className="relative z-10 text-center text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto mb-6">
            <Image
              src={personalInfo.avatar}
              alt={personalInfo.name}
              fill
              className="rounded-full object-cover border-4 border-white shadow-2xl shadow-cyan-500/25"
              priority
            />
            {/* Glowing ring effect */}
            <div className="absolute inset-0 rounded-full border-2 border-cyan-400/50 animate-pulse" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-center"
        >
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-gradient-tech mb-6 tracking-tight">
            Hi! I'm {personalInfo.name.split(' ')[0]}
          </h1>
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl text-amber-200/90 mb-8 font-medium tracking-wide">
            {personalInfo.jobTitle}
          </h2>
          <p className="font-body text-lg md:text-xl lg:text-2xl text-amber-100/80 mb-12 max-w-4xl mx-auto leading-relaxed tracking-wide">
            {personalInfo.intro}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20"
        >
          <Button
            onClick={handleScrollToContact}
            variant="primary"
            className="font-heading bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-10 py-4 text-lg font-semibold shadow-2xl hover:shadow-amber-500/30 transition-all duration-300 transform hover:scale-105"
          >
            Get In Touch
          </Button>
          <Button
            onClick={handleScrollToPortfolio}
            variant="outline"
            className="font-heading border-2 border-amber-200/70 text-amber-200 hover:bg-amber-200/10 hover:border-amber-100 hover:text-amber-100 px-10 py-4 text-lg font-semibold transition-all duration-300 backdrop-blur-sm"
          >
            View My Work
          </Button>
        </motion.div>

        {/* Ultra Modern Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
          className="mt-12 flex justify-center"
        >
          <motion.button
            onClick={() => {
              const element = document.querySelector('#about');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="group relative"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Outer magnetic field */}
            <motion.div
              className="absolute -inset-8 rounded-full"
              animate={{
                background: [
                  "radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%)",
                  "radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, transparent 70%)",
                  "radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%)"
                ],
                scale: [1, 1.2, 1],
                transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }}
              whileHover={{
                scale: 1.5,
                background: "radial-gradient(circle, rgba(6, 182, 212, 0.2) 0%, transparent 50%)",
                transition: { duration: 0.3 }
              }}
            />

            {/* Main button container */}
            <motion.div
              className="relative w-16 h-16 rounded-full border border-white/20 backdrop-blur-md overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)"
              }}
              animate={{
                borderColor: [
                  "rgba(255,255,255,0.2)",
                  "rgba(6,182,212,0.5)",
                  "rgba(168,85,247,0.5)",
                  "rgba(6,182,212,0.5)",
                  "rgba(255,255,255,0.2)"
                ],
                transition: { duration: 6, repeat: Infinity }
              }}
              whileHover={{
                borderColor: "rgba(6,182,212,0.8)",
                boxShadow: "0 0 30px rgba(6,182,212,0.4), inset 0 0 20px rgba(6,182,212,0.1)",
                transition: { duration: 0.3 }
              }}
            >
              {/* Animated gradient background */}
              <motion.div
                className="absolute inset-0"
                animate={{
                  background: [
                    "linear-gradient(45deg, transparent, rgba(6,182,212,0.1), transparent)",
                    "linear-gradient(135deg, transparent, rgba(168,85,247,0.1), transparent)",
                    "linear-gradient(225deg, transparent, rgba(6,182,212,0.1), transparent)",
                    "linear-gradient(315deg, transparent, rgba(168,85,247,0.1), transparent)"
                  ],
                  transition: { duration: 8, repeat: Infinity }
                }}
              />

              {/* Floating particles */}
              <div className="absolute inset-0 overflow-hidden">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-40"
                    animate={{
                      x: [10, 50, 10],
                      y: [10, 50, 10],
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0],
                      transition: {
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 1,
                        ease: "easeInOut"
                      }
                    }}
                  />
                ))}
              </div>

              {/* Central arrow with morphing effect */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{
                    y: [0, -3, 0],
                    transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  }}
                  whileHover={{
                    scale: 1.2,
                    rotate: [0, -5, 5, 0],
                    transition: { duration: 0.6, repeat: 2 }
                  }}
                  whileTap={{
                    scale: 0.8,
                    y: 5,
                    transition: { duration: 0.1 }
                  }}
                  className="relative"
                >
                  {/* Glowing effect behind arrow */}
                  <motion.div
                    className="absolute inset-0 blur-sm"
                    animate={{
                      opacity: [0.5, 1, 0.5],
                      scale: [1, 1.2, 1],
                      transition: { duration: 2, repeat: Infinity }
                    }}
                  >
                    <svg
                      className="w-6 h-6 text-cyan-400"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" transform="rotate(90 12 12)" />
                    </svg>
                  </motion.div>

                  {/* Main arrow */}
                  <svg
                    className="w-6 h-6 relative z-10"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                  >
                    <motion.path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 14l-7 7m0 0l-7-7m7 7V3"
                      className="text-white group-hover:text-cyan-300"
                      animate={{
                        strokeDasharray: ["0 100", "50 100", "0 100"],
                        transition: { duration: 3, repeat: Infinity }
                      }}
                    />
                  </svg>
                </motion.div>
              </div>

              {/* Ripple effect on click */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-cyan-400/0"
                whileTap={{
                  scale: [1, 2],
                  borderColor: ["rgba(6,182,212,0.8)", "rgba(6,182,212,0)"],
                  transition: { duration: 0.6 }
                }}
              />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </Section>
  );
};