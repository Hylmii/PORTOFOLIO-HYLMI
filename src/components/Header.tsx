'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useTransform } from 'framer-motion';
import { Bars3Icon, XMarkIcon, HomeIcon, UserIcon, WrenchScrewdriverIcon, BriefcaseIcon, CalendarIcon, ChatBubbleLeftRightIcon, EnvelopeIcon, CpuChipIcon } from '@heroicons/react/24/outline';

const navigation = [
  { name: 'Home', href: '#home', icon: HomeIcon },
  { name: 'About', href: '#about', icon: UserIcon },
  { name: 'Skills', href: '#skills', icon: WrenchScrewdriverIcon },
  { name: 'Portfolio', href: '#portfolio', icon: BriefcaseIcon },
  { name: 'Experience', href: '#experience', icon: CpuChipIcon },
  { name: 'Activity', href: '#activity', icon: CalendarIcon },
  { name: 'Testimonials', href: '#testimonials', icon: ChatBubbleLeftRightIcon },
  { name: 'Contact', href: '#contact', icon: EnvelopeIcon },
];

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  useEffect(() => {
    const handleScroll = () => {
      const sections = navigation.map(item => item.href.slice(1));
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Main Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-slate-950/95 backdrop-blur-xl shadow-2xl border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-cyan-600/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        
        <nav className="container-responsive">
          <div className="flex items-center justify-between py-4 lg:py-6">
            
            {/* Logo with enhanced animation */}
            <motion.div 
              className="flex lg:flex-1"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <motion.a 
                href="#home" 
                className="relative group"
                whileHover={{ scale: 1.02 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                <div className="relative font-display text-xl md:text-2xl lg:text-3xl tracking-tight">
                  <span className="relative z-10 text-white font-bold">Hylmi Rafif Rabbani</span>
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-amber-500 to-orange-500"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.a>
            </motion.div>
            
            {/* Mobile menu button */}
            <div className="flex lg:hidden">
              <motion.button
                type="button"
                className="relative p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all duration-300"
                onClick={() => setMobileMenuOpen(true)}
                whileHover={{ scale: 1.05, rotate: 5 }}
                whileTap={{ scale: 0.95, rotate: -5 }}
              >
                <motion.div
                  animate={mobileMenuOpen ? { rotate: 45 } : { rotate: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Bars3Icon className="h-6 w-6" />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden lg:flex lg:gap-x-2">
              {navigation.map((item, index) => {
                const isActive = activeSection === item.href.slice(1);
                const Icon = item.icon;
                
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    onHoverStart={() => setHoveredItem(item.name)}
                    onHoverEnd={() => setHoveredItem(null)}
                    className="relative"
                  >
                    <motion.button
                      onClick={() => handleNavClick(item.href)}
                      className={`relative group flex items-center gap-2 px-4 py-2.5 rounded-2xl font-heading text-sm font-medium transition-all duration-300 ${
                        isActive 
                          ? 'text-white bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30' 
                          : 'text-gray-300 hover:text-white'
                      }`}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {/* Background blur effect */}
                      <div className={`absolute inset-0 bg-white/5 backdrop-blur-sm rounded-2xl transition-opacity duration-300 ${
                        hoveredItem === item.name ? 'opacity-100' : 'opacity-0'
                      }`} />
                      
                      {/* Icon */}
                      <motion.div
                        animate={isActive ? { rotate: [0, 10, -10, 0] } : {}}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon className="h-4 w-4" />
                      </motion.div>
                      
                      {/* Text */}
                      <span className="relative z-10">{item.name}</span>
                      
                      {/* Active indicator */}
                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                          />
                        )}
                      </AnimatePresence>
                      
                      {/* Hover glow effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-blue-500/0 to-purple-500/0 rounded-2xl"
                        animate={hoveredItem === item.name ? {
                          background: "linear-gradient(90deg, rgba(6, 182, 212, 0.1) 0%, rgba(59, 130, 246, 0.1) 50%, rgba(168, 85, 247, 0.1) 100%)"
                        } : {}}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.button>
                    
                    {/* Tooltip */}
                    <AnimatePresence>
                      {hoveredItem === item.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.8 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.8 }}
                          className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 px-3 py-1.5 bg-slate-800/90 backdrop-blur-md text-white text-xs font-medium rounded-lg border border-white/10 whitespace-nowrap"
                        >
                          Navigate to {item.name}
                          <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-slate-800/90 rotate-45" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Scroll Progress Indicator */}
        <motion.div
          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 origin-left"
          style={{ scaleX }}
        />
      </motion.header>

      {/* Enhanced Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop with blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            
            {/* Mobile Menu Panel */}
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="lg:hidden fixed inset-y-0 right-0 z-50 w-full max-w-sm"
            >
              <div className="relative h-full bg-slate-950/95 backdrop-blur-xl border-l border-white/10 shadow-2xl">
                {/* Animated background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-cyan-600/10" />
                
                <div className="relative h-full flex flex-col">
                  {/* Header */}
                  <div className="flex items-center justify-between p-6 border-b border-white/10">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <a href="#home" className="font-display text-xl text-gradient-accent">
                        Hylmi Rafif Rabbani
                      </a>
                    </motion.div>
                    
                    <motion.button
                      type="button"
                      className="p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors duration-300"
                      onClick={() => setMobileMenuOpen(false)}
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      initial={{ opacity: 0, rotate: -90 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <XMarkIcon className="h-6 w-6" />
                    </motion.button>
                  </div>
                  
                  {/* Navigation Items */}
                  <div className="flex-1 px-6 py-8">
                    <div className="space-y-3">
                      {navigation.map((item, index) => {
                        const Icon = item.icon;
                        const isActive = activeSection === item.href.slice(1);
                        
                        return (
                          <motion.div
                            key={item.name}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 * index, duration: 0.5 }}
                          >
                            <motion.button
                              onClick={() => handleNavClick(item.href)}
                              className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-heading text-left transition-all duration-300 group ${
                                isActive 
                                  ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-white border border-cyan-500/30' 
                                  : 'text-gray-300 hover:text-white hover:bg-white/10'
                              }`}
                              whileHover={{ scale: 1.02, x: 5 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              {/* Icon with animation */}
                              <motion.div
                                className={`p-2 rounded-xl transition-all duration-300 ${
                                  isActive 
                                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white' 
                                    : 'bg-white/10 group-hover:bg-white/20'
                                }`}
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.5 }}
                              >
                                <Icon className="h-5 w-5" />
                              </motion.div>
                              
                              {/* Text */}
                              <span className="font-medium text-lg">{item.name}</span>
                              
                              {/* Active indicator */}
                              <AnimatePresence>
                                {isActive && (
                                  <motion.div
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0, opacity: 0 }}
                                    className="ml-auto w-2 h-2 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                                  />
                                )}
                              </AnimatePresence>
                            </motion.button>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                  
                  {/* Footer with Simple Portfolio Info */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="p-6 border-t border-white/10"
                  >
                    <div className="text-center">
                      <p className="font-body text-sm text-gray-400 mb-3">
                        Portfolio • 2025
                      </p>
                      
                      {/* Simple Status Indicators */}
                      <div className="flex justify-center gap-4">
                        <motion.div
                          className="flex items-center gap-2"
                          animate={{
                            opacity: [0.6, 1, 0.6]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        >
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                          <span className="text-xs text-gray-400 font-mono">ONLINE</span>
                        </motion.div>
                        
                        <motion.div
                          className="flex items-center gap-2"
                          animate={{
                            opacity: [0.6, 1, 0.6]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: 0.5,
                            ease: "easeInOut"
                          }}
                        >
                          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                          <span className="text-xs text-gray-400 font-mono">READY</span>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
