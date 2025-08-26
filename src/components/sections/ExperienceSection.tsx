'use client';

import { motion } from 'framer-motion';
import { Section } from '../ui/Section';
import { SectionTitle } from '../ui/SectionTitle';
import { experiences } from '@/data/portfolio';
import { DevOpsIcons } from '../ui/DevOpsIcons';
import { BackgroundEffects } from '../ui/BackgroundEffects';

export const ExperienceSection: React.FC = () => {
  return (
    <Section id="experience" className="relative overflow-hidden">
      {/* DevOps Icons Background */}
      <DevOpsIcons section="experience" size="md" />
      
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <BackgroundEffects variant="holographic" intensity="medium" />
      </div>
      
      {/* Enhanced DevOps Timeline Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-emerald-950 to-teal-950">
        {/* DevOps pipeline flow */}
        <div className="absolute inset-0 overflow-hidden">
          <svg className="w-full h-full opacity-10">
            {/* Main pipeline flow */}
            <motion.path
              d="M100,100 Q300,50 500,100 T900,100"
              stroke="rgba(16, 185, 129, 0.3)"
              strokeWidth="3"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 4, repeat: Infinity, repeatType: "loop" }}
            />
            
            {/* Branch pipelines */}
            <motion.path
              d="M300,100 Q350,150 400,100"
              stroke="rgba(6, 182, 212, 0.3)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1, duration: 2, repeat: Infinity }}
            />
            
            <motion.path
              d="M600,100 Q650,150 700,100"
              stroke="rgba(168, 85, 247, 0.3)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 2, duration: 2, repeat: Infinity }}
            />

            {/* Pipeline stages */}
            {[200, 400, 600, 800].map((x, i) => (
              <motion.g key={i}>
                <motion.circle
                  cx={x}
                  cy="100"
                  r="12"
                  fill="rgba(16, 185, 129, 0.4)"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.4, 0.8, 0.4],
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.5,
                    repeat: Infinity,
                  }}
                />
                <motion.text
                  x={x}
                  y="140"
                  textAnchor="middle"
                  className="fill-emerald-400/50 text-xs font-mono"
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 2, delay: i * 0.5, repeat: Infinity }}
                >
                  {['Plan', 'Code', 'Build', 'Deploy'][i]}
                </motion.text>
              </motion.g>
            ))}
          </svg>
        </div>
        
        {/* Floating metrics */}
        <div className="absolute inset-0 overflow-hidden">
          {[
            { metric: '99.9%', label: 'Uptime', x: 10, y: 20 },
            { metric: '< 5min', label: 'Deploy', x: 80, y: 30 },
            { metric: '24/7', label: 'Monitor', x: 15, y: 70 },
            { metric: 'Zero', label: 'Downtime', x: 85, y: 80 }
          ].map((item, i) => (
            <motion.div
              key={item.label}
              className="absolute text-center"
              style={{
                left: `${item.x}%`,
                top: `${item.y}%`
              }}
              animate={{
                y: [0, -10, 0],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div className="text-emerald-400/40 font-bold text-sm">{item.metric}</div>
              <div className="text-teal-400/30 text-xs font-mono">{item.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Circuit pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              radial-gradient(circle at 25% 25%, rgba(16, 185, 129, 0.1) 2px, transparent 2px),
              radial-gradient(circle at 75% 75%, rgba(6, 182, 212, 0.1) 2px, transparent 2px),
              linear-gradient(45deg, transparent 48%, rgba(16, 185, 129, 0.05) 49%, rgba(16, 185, 129, 0.05) 51%, transparent 52%)
            `,
            backgroundSize: '60px 60px, 60px 60px, 40px 40px'
          }}
        />
      </div>

      <div className="relative z-10">{/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <SectionTitle
          title="Experience"
          subtitle="My professional journey and key achievements"
        />

        <div className="max-w-4xl mx-auto">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, rotateY: index % 2 === 0 ? -15 : 15 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ 
                delay: index * 0.2, 
                duration: 0.8,
                type: "spring",
                stiffness: 100 
              }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.02,
                rotateY: index % 2 === 0 ? 2 : -2,
                transition: { duration: 0.3 }
              }}
              className="relative group"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Enhanced Timeline line with animation */}
              {index < experiences.length - 1 && (
                <motion.div 
                  className="absolute left-6 top-16 w-0.5 bg-gradient-to-b from-emerald-400 via-teal-400 to-cyan-400"
                  initial={{ height: 0, opacity: 0 }}
                  whileInView={{ height: "100%", opacity: 0.6 }}
                  transition={{ delay: (index * 0.2) + 0.5, duration: 1 }}
                  viewport={{ once: true }}
                  style={{ zIndex: 1 }}
                />
              )}

              <div className="flex items-start mb-12">
                {/* Enhanced Timeline dot with pulse effect */}
                <motion.div 
                  className="relative z-10 flex-shrink-0 mr-6"
                  whileHover={{ scale: 1.2 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.div
                    className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/30"
                    animate={{
                      boxShadow: [
                        "0 0 20px rgba(16, 185, 129, 0.3)",
                        "0 0 30px rgba(16, 185, 129, 0.5)",
                        "0 0 20px rgba(16, 185, 129, 0.3)"
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <motion.div 
                      className="w-6 h-6 bg-white rounded-full"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.div>
                  
                  {/* Ripple effect */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-emerald-400"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 0, 0.5]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>

                {/* Enhanced Content Card */}
                <motion.div 
                  className="bg-slate-800/40 backdrop-blur-md border border-emerald-500/20 rounded-2xl p-6 shadow-2xl flex-1 hover:shadow-emerald-500/20 transition-all duration-300 relative overflow-hidden group"
                  whileHover={{ 
                    borderColor: "rgba(16, 185, 129, 0.4)",
                    backgroundColor: "rgba(15, 23, 42, 0.6)"
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: (index * 0.2) + 0.3, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  {/* Scanning line effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.8 }}
                  />

                  <div className="relative z-10">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <motion.h3 
                          className="font-heading text-2xl md:text-3xl text-gradient-accent tracking-tight"
                          whileHover={{ color: "#67e8f9" }}
                          transition={{ duration: 0.2 }}
                        >
                          {experience.company}
                        </motion.h3>
                        <motion.p 
                          className="font-heading text-emerald-300 font-semibold tracking-wide"
                          whileHover={{ color: "#a7f3d0" }}
                          transition={{ duration: 0.2 }}
                        >
                          {experience.position}
                        </motion.p>
                      </div>
                      <motion.div 
                        className="font-mono text-sm text-gray-300/80 mt-2 md:mt-0 bg-slate-700/50 px-3 py-1 rounded-full border border-slate-600/50 tracking-wider"
                        whileHover={{ 
                          backgroundColor: "rgba(15, 23, 42, 0.8)",
                          borderColor: "rgba(16, 185, 129, 0.3)"
                        }}
                      >
                        {experience.startDate} - {experience.endDate}
                      </motion.div>
                    </div>

                    {/* Enhanced Responsibilities */}
                    <div className="mb-4">
                      <h5 className="font-semibold text-emerald-100 mb-3 flex items-center">
                        <span className="w-2 h-2 bg-emerald-400 rounded-full mr-2"></span>
                        Key Responsibilities:
                      </h5>
                      <ul className="space-y-2">
                        {experience.responsibilities.map((responsibility, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: (index * 0.1) + (idx * 0.05), duration: 0.4 }}
                            viewport={{ once: true }}
                            className="flex items-start text-gray-200 [text-shadow:_1px_1px_2px_rgb(0_0_0)] group/item"
                          >
                            <motion.div 
                              className="w-2 h-2 bg-emerald-400 rounded-full mr-3 mt-2 flex-shrink-0"
                              whileHover={{ scale: 1.5, backgroundColor: "#34d399" }}
                              transition={{ duration: 0.2 }}
                            />
                            <span className="group-hover/item:text-emerald-100 transition-colors">
                              {responsibility}
                            </span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    {/* Enhanced Achievements */}
                    {experience.achievements && experience.achievements.length > 0 && (
                      <div>
                        <h5 className="font-semibold text-teal-100 mb-3 flex items-center">
                          <span className="w-2 h-2 bg-teal-400 rounded-full mr-2"></span>
                          Key Achievements:
                        </h5>
                        <ul className="space-y-2">
                          {experience.achievements.map((achievement, idx) => (
                            <motion.li
                              key={idx}
                              initial={{ opacity: 0, x: 20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ delay: (index * 0.1) + (idx * 0.05) + 0.2, duration: 0.4 }}
                              viewport={{ once: true }}
                              className="flex items-start text-gray-200 [text-shadow:_1px_1px_2px_rgb(0_0_0)] group/item"
                            >
                              <motion.div 
                                className="w-2 h-2 bg-teal-400 rounded-full mr-3 mt-2 flex-shrink-0"
                                whileHover={{ scale: 1.5, backgroundColor: "#2dd4bf" }}
                                transition={{ duration: 0.2 }}
                              />
                              <span className="group-hover/item:text-teal-100 transition-colors">
                                {achievement}
                              </span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Progress bar at bottom */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                    style={{ transformOrigin: "left" }}
                  />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
      </div> {/* Close content wrapper */}
    </Section>
  );
};
