'use client';

import { motion } from 'framer-motion';
import { Section } from '../ui/Section';
import { SectionTitle } from '../ui/SectionTitle';
import { aboutMe } from '../../data/portfolio';

export const AboutSection: React.FC = () => {
  return (
    <Section id="about" className="relative overflow-hidden">
      {/* DevOps/Cyber Modern Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
        {/* Circuit board pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, rgba(0, 255, 255, 0.1) 1px, transparent 1px),
              radial-gradient(circle at 80% 50%, rgba(0, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.05) 1px, transparent 1px),
              linear-gradient(rgba(59, 130, 246, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '100px 50px, 100px 50px, 20px 20px, 20px 20px'
          }}
        />
        
        {/* Floating tech keywords */}
        <div className="absolute inset-0 overflow-hidden">
          {['kubectl', 'docker', 'terraform', 'ansible'].map((tech, i) => (
            <motion.div
              key={tech}
              className="absolute text-cyan-400/20 font-mono text-sm"
              style={{
                left: `${15 + i * 20}%`,
                top: `${20 + i * 15}%`
              }}
              animate={{
                y: [-20, -40, -20],
                opacity: [0.1, 0.3, 0.1],
                transition: { duration: 4 + i, repeat: Infinity }
              }}
            >
              {tech}
            </motion.div>
          ))}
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
            title="About Me"
            subtitle="Get to know me better"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <h3 className="text-2xl font-bold text-white mb-4">
                Personal Bio
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                {aboutMe.bio}
              </p>
            </motion.div>

            {/* Core Skills & Values */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Core Skills */}
              <div>
                <h3 className="text-xl font-bold text-white mb-4">
                  Core Skills
                </h3>
                <ul className="space-y-2">
                  {aboutMe.coreSkills.map((skill, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index, duration: 0.3 }}
                      viewport={{ once: true }}
                      className="flex items-center text-gray-300"
                    >
                      <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></div>
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Work Values */}
              <div>
                <h3 className="text-xl font-bold text-white mb-4">
                  Work Values
                </h3>
                <ul className="space-y-2">
                  {aboutMe.values.map((value, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index, duration: 0.3 }}
                      viewport={{ once: true }}
                      className="flex items-center text-gray-300"
                    >
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                      {value}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};
