'use client';

import { motion } from 'framer-motion';
import { Section } from '../ui/Section';
import { SectionTitle } from '../ui/SectionTitle';

export const ActivitySection: React.FC = () => {
  return (
    <Section id="activity" className="relative overflow-hidden">
      {/* Enhanced DevOps Activity Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950">
        {/* DevOps Activity Flow */}
        <div className="absolute inset-0 overflow-hidden">
          <svg className="w-full h-full opacity-10">
            {/* Activity workflow paths */}
            <motion.path
              d="M50,200 Q250,100 450,200 T850,200"
              stroke="rgba(139, 92, 246, 0.3)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 5, repeat: Infinity, repeatType: "loop" }}
            />
            
            <motion.path
              d="M100,400 Q300,300 500,400 T900,400"
              stroke="rgba(99, 102, 241, 0.3)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1, duration: 5, repeat: Infinity, repeatType: "loop" }}
            />

            {/* Activity nodes */}
            {[200, 400, 600, 800].map((x, i) => (
              <motion.g key={i}>
                <motion.circle
                  cx={x}
                  cy={200 + (i % 2) * 200}
                  r="10"
                  fill="rgba(139, 92, 246, 0.4)"
                  animate={{
                    scale: [1, 1.4, 1],
                    opacity: [0.4, 0.8, 0.4],
                  }}
                  transition={{
                    duration: 2.5,
                    delay: i * 0.6,
                    repeat: Infinity,
                  }}
                />
                <motion.text
                  x={x}
                  y={240 + (i % 2) * 200}
                  textAnchor="middle"
                  className="fill-violet-400/50 text-xs font-mono"
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 2.5, delay: i * 0.6, repeat: Infinity }}
                >
                  {['Plan', 'Execute', 'Monitor', 'Optimize'][i]}
                </motion.text>
              </motion.g>
            ))}
          </svg>
        </div>

        {/* Floating activity metrics */}
        <div className="absolute inset-0 overflow-hidden">
          {[
            { icon: '📊', label: 'Analytics', metric: '100%', x: 10, y: 15 },
            { icon: '🎯', label: 'Goals', metric: '95%', x: 80, y: 25 },
            { icon: '⚡', label: 'Speed', metric: 'Fast', x: 15, y: 75 },
            { icon: '🚀', label: 'Growth', metric: '+200%', x: 85, y: 85 },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              className="absolute text-center"
              style={{
                left: `${item.x}%`,
                top: `${item.y}%`
              }}
              animate={{
                y: [0, -12, 0],
                rotate: [0, 5, -5, 0],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div className="text-2xl mb-1">{item.icon}</div>
              <div className="text-violet-400/50 font-bold text-sm">{item.metric}</div>
              <div className="text-indigo-400/40 text-xs font-mono">{item.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Hexagonal tech pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              radial-gradient(circle at 30% 30%, rgba(139, 92, 246, 0.1) 2px, transparent 2px),
              radial-gradient(circle at 70% 70%, rgba(99, 102, 241, 0.1) 2px, transparent 2px),
              linear-gradient(60deg, transparent 40%, rgba(139, 92, 246, 0.05) 40%, rgba(139, 92, 246, 0.05) 60%, transparent 60%)
            `,
            backgroundSize: '80px 80px, 80px 80px, 50px 50px'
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
            title="Activity"
            subtitle="My work life activities and professional engagements"
          />

          {/* Enhanced Activity Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center py-16"
          >
            <motion.div
              className="bg-slate-800/40 backdrop-blur-md border border-violet-500/20 rounded-2xl p-12 max-w-2xl mx-auto relative overflow-hidden group"
              whileHover={{ 
                borderColor: "rgba(139, 92, 246, 0.4)",
                backgroundColor: "rgba(15, 23, 42, 0.6)"
              }}
              transition={{ duration: 0.3 }}
            >
              {/* Scanning effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-violet-400/10 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.8 }}
              />

              <div className="relative z-10">
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    opacity: [0.7, 1, 0.7]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="text-6xl mb-6"
                >
                  🚧
                </motion.div>
                
                <motion.h3 
                  className="font-heading text-2xl md:text-3xl text-gradient-accent mb-4 tracking-tight"
                  whileHover={{ color: "#c084fc" }}
                  transition={{ duration: 0.2 }}
                >
                  Coming Soon
                </motion.h3>
                
                <motion.p 
                  className="text-violet-200 text-lg leading-relaxed [text-shadow:_1px_1px_2px_rgb(0_0_0)]"
                  whileHover={{ color: "#ddd6fe" }}
                  transition={{ duration: 0.2 }}
                >
                  This section will showcase my professional activities, work-life balance initiatives, 
                  and key engagements. Stay tuned for exciting updates!
                </motion.p>
                
                <motion.div
                  className="mt-6 flex justify-center space-x-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  {['💡', '📊', '🎯'].map((emoji, i) => (
                    <motion.span
                      key={emoji}
                      className="text-3xl"
                      animate={{ 
                        y: [0, -10, 0],
                        transition: { 
                          duration: 2,
                          delay: i * 0.2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }
                      }}
                    >
                      {emoji}
                    </motion.span>
                  ))}
                </motion.div>
              </div>

              {/* Progress indicator */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-400 via-purple-500 to-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                style={{ transformOrigin: "left" }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </Section>
  );
};
