'use client';

import { motion } from 'framer-motion';
import { Section } from '../ui/Section';
import { SectionTitle } from '../ui/SectionTitle';
import { skills } from '@/data/portfolio';
import { DevOpsIcons } from '../ui/DevOpsIcons';
import { BackgroundEffects } from '../ui/BackgroundEffects';
import { FloatingElements } from '../ui/FloatingElements';

const skillIcons: { [key: string]: string } = {
  'HTML': '🌐',
  'CSS': '🎨',
  'JavaScript': '⚡',
  'React': '⚛️',
  'Next.js': '🚀',
  'Tailwind CSS': '💨',
  'Node.js': '🟢',
  'Express.js': '🔧',
  'PostgreSQL': '🐘',
  'MongoDB': '🍃',
  'Git': '📚',
  'Docker': '🐳',
  'AWS': '☁️',
  'DevOps': '⚙️',
  'API Development': '🔌',
  'Database Design': '🗄️',
  'Testing': '🧪',
  'CI/CD': '🔄',
  'Agile': '📋',
  'Problem Solving': '🧩',
  'Team Leadership': '👥',
  'Communication': '💬'
};

export const SkillsSection: React.FC = () => {
  return (
    <Section id="skills" className="relative overflow-hidden">
      {/* DevOps Icons Background */}
      <DevOpsIcons section="skills" size="lg" />
      
      {/* Floating Elements */}
      <FloatingElements count={12} type="numbers" intensity="medium" />
      
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <BackgroundEffects variant="matrix" intensity="medium" />
      </div>
      
      {/* Enhanced DevOps Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">
        {/* Kubernetes-like network nodes */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1000 1000">
            {[...Array(12)].map((_, i) => {
              const x = (i % 4) * 250 + 125;
              const y = Math.floor(i / 4) * 250 + 125;
              return (
                <g key={i}>
                  <motion.circle
                    cx={x}
                    cy={y}
                    r="4"
                    fill="rgba(59, 130, 246, 0.3)"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 0.8, 0.3],
                    }}
                    transition={{
                      duration: 3 + (i * 0.2),
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  {i < 11 && (
                    <motion.line
                      x1={x}
                      y1={y}
                      x2={(((i + 1) % 4) * 250 + 125)}
                      y2={(Math.floor((i + 1) / 4) * 250 + 125)}
                      stroke="rgba(6, 182, 212, 0.2)"
                      strokeWidth="1"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{
                        duration: 2,
                        delay: i * 0.3,
                        repeat: Infinity,
                        repeatType: "reverse"
                      }}
                    />
                  )}
                </g>
              );
            })}
          </svg>
        </div>
        
        {/* Terminal-like commands floating */}
        <div className="absolute inset-0 overflow-hidden">
          {['kubectl get pods', 'docker build .', 'terraform apply', 'git commit -m', 'npm run build'].map((cmd, i) => (
            <motion.div
              key={cmd}
              className="absolute text-green-400/20 font-mono text-xs"
              style={{
                left: `${10 + i * 18}%`,
                top: `${20 + (i % 3) * 30}%`
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.1, 0.4, 0.1],
                x: [0, 10, 0],
              }}
              transition={{ 
                duration: 6 + i, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              $ {cmd}
            </motion.div>
          ))}
        </div>

        {/* DevOps pipeline visualization */}
        <div className="absolute bottom-10 left-0 right-0 opacity-5">
          <div className="flex justify-center items-center space-x-8">
            {['Code', 'Build', 'Test', 'Deploy'].map((stage, i) => (
              <motion.div
                key={stage}
                className="flex items-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: i * 0.5 }}
              >
                <div className="w-8 h-8 rounded-full bg-cyan-400/30 flex items-center justify-center text-xs text-cyan-200">
                  {i + 1}
                </div>
                {i < 3 && (
                  <motion.div
                    className="w-16 h-0.5 bg-cyan-400/30"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: i * 0.5 + 0.3, duration: 0.5 }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <SectionTitle
            title="Skills & Technologies"
            subtitle="Tools and technologies I work with"
          />

          <div className="space-y-12">
            {skills.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: categoryIndex * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h3 className="font-heading text-2xl md:text-3xl text-gradient-primary mb-8 text-center tracking-tight">
                  {category.category}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                  {category.items.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8, rotateY: -180 }}
                      whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                      transition={{ 
                        delay: (categoryIndex * 0.1) + (skillIndex * 0.05), 
                        duration: 0.6,
                        type: "spring",
                        stiffness: 100
                      }}
                      viewport={{ once: true }}
                      whileHover={{ 
                        scale: 1.08,
                        rotateY: 10,
                        boxShadow: "0 10px 30px rgba(6, 182, 212, 0.3)"
                      }}
                      className="bg-slate-800/40 backdrop-blur-md border border-cyan-500/20 rounded-xl p-4 text-center hover:bg-gradient-to-br hover:from-cyan-900/40 hover:to-blue-900/40 hover:border-cyan-400/60 transition-all duration-300 cursor-pointer relative overflow-hidden group"
                    >
                      {/* Scanning line effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent"
                        initial={{ x: "-100%" }}
                        whileHover={{ x: "100%" }}
                        transition={{ duration: 0.6 }}
                      />
                      
                      <motion.div 
                        className="text-3xl mb-2 relative z-10"
                        whileHover={{ 
                          scale: 1.2,
                          rotate: [0, -10, 10, 0],
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {skillIcons[skill] || '💻'}
                      </motion.div>
                      
                      <span className="font-body text-sm font-medium text-amber-100/90 relative z-10 group-hover:text-cyan-100 transition-colors tracking-wide">
                        {skill}
                      </span>
                      
                      {/* Progress bar at bottom */}
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                        style={{ transformOrigin: "left" }}
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
};
