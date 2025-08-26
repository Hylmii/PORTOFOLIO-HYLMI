'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Section } from '../ui/Section';
import { SectionTitle } from '../ui/SectionTitle';
import { Button } from '../ui/Button';
import { MaintenancePopup } from '../ui/MaintenancePopup';
import { personalInfo } from '@/data/portfolio';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [showMaintenancePopup, setShowMaintenancePopup] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Show maintenance popup instead of processing the form
    setShowMaintenancePopup(true);
  };

  const socialLinks = [
    {
      name: 'Email',
      url: `mailto:${personalInfo.email}`,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.95L18 8M3 8v8a2 2 0 002 2h14a2 2 0 002-2V8M3 8a2 2 0 012-2h14a2 2 0 012 2" />
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      url: personalInfo.linkedin,
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      )
    },
    {
      name: 'GitHub',
      url: personalInfo.github,
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      )
    }
  ];

  return (
    <Section id="contact" className="relative overflow-hidden">
      {/* Enhanced DevOps Contact Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-cyan-950 to-indigo-950">
        {/* DevOps communication network */}
        <div className="absolute inset-0 overflow-hidden">
          <svg className="w-full h-full opacity-10">
            {/* Communication flow paths */}
            <motion.path
              d="M50,150 Q300,100 550,150 T1050,150"
              stroke="rgba(6, 182, 212, 0.3)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 8, repeat: Infinity, repeatType: "loop" }}
            />
            
            <motion.path
              d="M100,300 Q350,250 600,300 T1100,300"
              stroke="rgba(99, 102, 241, 0.3)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 2, duration: 8, repeat: Infinity, repeatType: "loop" }}
            />

            <motion.path
              d="M200,450 Q450,400 700,450 T1200,450"
              stroke="rgba(16, 185, 129, 0.3)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 4, duration: 8, repeat: Infinity, repeatType: "loop" }}
            />

            {/* Communication nodes */}
            {[300, 500, 700, 900].map((x, i) => (
              <motion.g key={i}>
                <motion.circle
                  cx={x}
                  cy={150 + (i % 3) * 150}
                  r="12"
                  fill="rgba(6, 182, 212, 0.4)"
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 1] }}
                  transition={{ 
                    delay: i * 0.5,
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 6
                  }}
                />
                <motion.circle
                  cx={x}
                  cy={150 + (i % 3) * 150}
                  r="12"
                  fill="none"
                  stroke="rgba(6, 182, 212, 0.6)"
                  strokeWidth="2"
                  initial={{ scale: 1, opacity: 1 }}
                  animate={{ scale: 2, opacity: 0 }}
                  transition={{ 
                    delay: i * 0.5,
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 6
                  }}
                />
              </motion.g>
            ))}
          </svg>
        </div>

        {/* Floating DevOps icons */}
        <div className="absolute inset-0 overflow-hidden">
          {[
            { icon: "📧", x: "20%", y: "30%", delay: 0, label: "Messages" },
            { icon: "🌐", x: "80%", y: "20%", delay: 1, label: "Network" },
            { icon: "📞", x: "15%", y: "70%", delay: 2, label: "Calls" },
            { icon: "💬", x: "85%", y: "80%", delay: 3, label: "Chat" },
            { icon: "📨", x: "60%", y: "60%", delay: 4, label: "Email" },
            { icon: "🔗", x: "40%", y: "25%", delay: 5, label: "Connect" }
          ].map((item, i) => (
            <motion.div
              key={i}
              className="absolute pointer-events-none"
              style={{ left: item.x, top: item.y }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: [0, 0.6, 0],
                y: [20, -20, 20],
                rotate: [0, 10, -10, 0]
              }}
              transition={{
                delay: item.delay,
                duration: 8,
                repeat: Infinity,
                repeatType: "loop"
              }}
            >
              <div className="text-3xl mb-1">{item.icon}</div>
              <div className="text-cyan-400/40 text-xs font-mono">{item.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Digital mesh pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 20%, rgba(6, 182, 212, 0.1) 2px, transparent 2px),
              radial-gradient(circle at 80% 80%, rgba(99, 102, 241, 0.1) 2px, transparent 2px),
              linear-gradient(30deg, transparent 40%, rgba(6, 182, 212, 0.05) 40%, rgba(6, 182, 212, 0.05) 60%, transparent 60%)
            `,
            backgroundSize: '120px 120px, 120px 120px, 80px 80px'
          }}
        />
      </div>

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <SectionTitle
            title="Get In Touch"
            subtitle="I'm always open to discussing new opportunities and interesting projects"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8, type: "spring", stiffness: 100 }}
              viewport={{ once: true }}
              className="relative"
            >
              <motion.div
                className="bg-slate-800/40 backdrop-blur-md border border-cyan-500/20 rounded-2xl p-8 relative overflow-hidden group"
                whileHover={{ 
                  borderColor: "rgba(6, 182, 212, 0.4)",
                  backgroundColor: "rgba(15, 23, 42, 0.6)"
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Scanning effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.8 }}
                />

                <div className="relative z-10">
                  <motion.h3 
                    className="text-2xl font-bold text-amber-100 mb-6 [text-shadow:_1px_1px_2px_rgb(0_0_0)]"
                    whileHover={{ color: "#67e8f9" }}
                    transition={{ duration: 0.2 }}
                  >
                    Send Message
                  </motion.h3>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                      viewport={{ once: true }}
                    >
                      <label htmlFor="name" className="block text-sm font-medium text-cyan-200 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-cyan-500/30 rounded-lg focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 bg-slate-700/50 text-white placeholder-gray-400 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/50"
                        placeholder="Your name"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                      viewport={{ once: true }}
                    >
                      <label htmlFor="email" className="block text-sm font-medium text-cyan-200 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-cyan-500/30 rounded-lg focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 bg-slate-700/50 text-white placeholder-gray-400 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/50"
                        placeholder="your.email@example.com"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.6 }}
                      viewport={{ once: true }}
                    >
                      <label htmlFor="subject" className="block text-sm font-medium text-cyan-200 mb-2">
                        Subject *
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-cyan-500/30 rounded-lg focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 bg-slate-700/50 text-white placeholder-gray-400 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/50"
                        placeholder="What's this about?"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6, duration: 0.6 }}
                      viewport={{ once: true }}
                    >
                      <label htmlFor="message" className="block text-sm font-medium text-cyan-200 mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-cyan-500/30 rounded-lg focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 bg-slate-700/50 text-white placeholder-gray-400 backdrop-blur-sm resize-none transition-all duration-300 hover:border-cyan-400/50"
                        placeholder="Your message..."
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7, duration: 0.6 }}
                      viewport={{ once: true }}
                    >
                      <Button
                        type="submit"
                        disabled={false}
                        className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                        size="lg"
                      >
                        Send Message
                      </Button>
                    </motion.div>
                  </form>
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8, type: "spring", stiffness: 100 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <motion.div
                className="bg-slate-800/40 backdrop-blur-md border border-cyan-500/20 rounded-2xl p-8 relative overflow-hidden group"
                whileHover={{ 
                  borderColor: "rgba(6, 182, 212, 0.4)",
                  backgroundColor: "rgba(15, 23, 42, 0.6)"
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Scanning effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.8 }}
                />

                <div className="relative z-10">
                  <motion.h3 
                    className="text-2xl font-bold text-amber-100 mb-6 [text-shadow:_1px_1px_2px_rgb(0_0_0)]"
                    whileHover={{ color: "#67e8f9" }}
                    transition={{ duration: 0.2 }}
                  >
                    Let's Connect
                  </motion.h3>
                  <p className="text-cyan-100 leading-relaxed mb-8 opacity-90">
                    I'm always interested in hearing about new projects and opportunities. 
                    Whether you're a company looking to hire, or you're a fellow developer 
                    wanting to collaborate, I'd love to hear from you.
                  </p>

                  {/* Social Links */}
                  <div>
                    <h4 className="text-lg font-semibold text-amber-100 mb-6 [text-shadow:_1px_1px_2px_rgb(0_0_0)]">
                      Contact Information
                    </h4>
                    <div className="space-y-4">
                      {socialLinks.map((link, index) => (
                        <motion.a
                          key={link.name}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 * index, duration: 0.6 }}
                          whileHover={{ 
                            scale: 1.02,
                            backgroundColor: "rgba(6, 182, 212, 0.1)"
                          }}
                          whileTap={{ scale: 0.98 }}
                          className="flex items-center p-4 bg-slate-700/50 backdrop-blur-sm border border-cyan-500/30 rounded-xl shadow-md hover:shadow-xl hover:border-cyan-400/50 transition-all group/link"
                        >
                          <motion.div 
                            className="text-cyan-400 mr-4"
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.6 }}
                          >
                            {link.icon}
                          </motion.div>
                          <span className="font-medium text-cyan-100 group-hover/link:text-white transition-colors">
                            {link.name}
                          </span>
                          <motion.div
                            className="ml-auto opacity-0 group-hover/link:opacity-100 transition-opacity"
                            initial={{ x: -10 }}
                            whileHover={{ x: 0 }}
                          >
                            <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </motion.div>
                        </motion.a>
                      ))}
                    </div>
                  </div>

                  {/* Response Time */}
                  <motion.div 
                    className="bg-gradient-to-r from-cyan-500/20 to-blue-600/20 p-6 rounded-xl border border-cyan-400/30 mt-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <h4 className="font-semibold text-cyan-100 mb-2 flex items-center">
                      <svg className="w-5 h-5 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Quick Response
                    </h4>
                    <p className="text-cyan-200">
                      I ensure timely responses. Kindly share a detailed proposal regarding the potential business collaboration.
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Maintenance Popup */}
      <MaintenancePopup 
        isOpen={showMaintenancePopup}
        onClose={() => setShowMaintenancePopup(false)}
      />
    </Section>
  );
};

export default Contact;
