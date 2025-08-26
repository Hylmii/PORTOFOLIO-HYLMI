'use client';

import { motion } from 'framer-motion';
import { Section } from '../ui/Section';
import { SectionTitle } from '../ui/SectionTitle';
import { aboutMe } from '@/data/portfolio';
import { CheckCircleIcon, SparklesIcon, HeartIcon } from '@heroicons/react/24/outline';
import { DevOpsIcons } from '../ui/DevOpsIcons';
import { BackgroundEffects } from '../ui/BackgroundEffects';
import { FloatingElements } from '../ui/FloatingElements';

export const AboutSection: React.FC = () => {
  return (
    <Section id="about" className="relative overflow-hidden">
      {/* DevOps Icons Background */}
      <DevOpsIcons section="about" size="md" />
      
      {/* Floating Elements */}
      <FloatingElements count={8} type="shapes" intensity="low" />
      
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <BackgroundEffects variant="circuit" intensity="low" />
      </div>
      
      {/* Minimal Modern Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">
        {/* Subtle geometric pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(30deg, transparent 40%, rgba(59, 130, 246, 0.1) 40%, rgba(59, 130, 246, 0.1) 60%, transparent 60%),
              linear-gradient(-30deg, transparent 40%, rgba(6, 182, 212, 0.1) 40%, rgba(6, 182, 212, 0.1) 60%, transparent 60%)
            `,
            backgroundSize: '60px 60px'
          }}
        />
        
        {/* Floating orbs */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${20 + i * 30}%`,
                top: `${30 + i * 20}%`,
                width: `${100 + i * 50}px`,
                height: `${100 + i * 50}px`,
                background: `radial-gradient(circle, rgba(${i === 0 ? '59, 130, 246' : i === 1 ? '6, 182, 212' : '168, 85, 247'}, 0.1) 0%, transparent 70%)`
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
                transition: { duration: 6 + i * 2, repeat: Infinity, ease: "easeInOut" }
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <SectionTitle
            title="About Me"
            subtitle="Passionate about technology, cybersecurity, and creating meaningful solutions"
          />

          <div className="max-w-6xl mx-auto">
            {/* Main Bio Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                      <SparklesIcon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading text-3xl md:text-4xl text-gradient-accent mb-6 tracking-tight">
                      My Journey
                    </h3>
                    <p className="font-body text-gray-200/90 text-lg md:text-xl leading-relaxed tracking-wide">
                      {aboutMe.bio}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Skills & Values Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Core Skills Card */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 shadow-xl h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                      <CheckCircleIcon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-heading text-xl md:text-2xl text-gradient-tech tracking-tight">
                      Core Expertise
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {aboutMe.coreSkills.map((skill, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * index, duration: 0.5 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3 group"
                      >
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:scale-125 transition-transform"></div>
                        <span className="font-body text-gray-200/90 group-hover:text-amber-100 transition-colors text-lg tracking-wide">
                          {skill}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Work Values Card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 shadow-xl h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                      <HeartIcon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-heading text-xl md:text-2xl text-gradient-accent tracking-tight">
                      Core Values
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {aboutMe.values.map((value, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * index, duration: 0.5 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3 group"
                      >
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 group-hover:scale-125 transition-transform"></div>
                        <span className="font-body text-gray-200/90 group-hover:text-amber-100 transition-colors text-lg tracking-wide">
                          {value}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Education Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              viewport={{ once: true }}
              className="mt-12"
            >
              <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="font-heading text-3xl md:text-4xl text-gradient-accent tracking-tight">
                    Education
                  </h3>
                </div>

                <div className="space-y-6">
                  {/* Education Timeline */}
                  {[
                    {
                      institution: "Purwadhika Digital Technology School",
                      degree: "Web & App Development Advanced",
                      period: "Jun 2025 – Nov 2025",
                      type: "Bootcamp",
                      color: "from-amber-400 to-orange-500",
                      score: "A+",
                      scoreColor: "from-yellow-400 to-amber-500"
                    },
                    {
                      institution: "BINUS University",
                      degree: "B.Tech, Computer and Information Systems Security",
                      period: "Aug 2021 – Jun 2025",
                      type: "Bachelor's Degree",
                      color: "from-blue-400 to-indigo-500",
                      score: "IPK 3.9",
                      scoreColor: "from-emerald-400 to-green-500"
                    },
                    {
                      institution: "Harvard Business School",
                      degree: "Business Administration and Management",
                      period: "Oct 2022 – Dec 2022",
                      type: "Certificate",
                      color: "from-red-400 to-pink-500",
                      score: "A",
                      scoreColor: "from-red-400 to-rose-500"
                    },
                    {
                      institution: "Binus Business School",
                      degree: "Mini MBA, Accounting and Business/Management",
                      period: "Sep 2022 – Dec 2022",
                      type: "Mini MBA",
                      color: "from-green-400 to-emerald-500",
                      score: "IPK 3.8",
                      scoreColor: "from-teal-400 to-cyan-500"
                    },
                    {
                      institution: "Future Gate International High School",
                      degree: "Science",
                      period: "Jul 2019 – Jul 2021",
                      type: "High School",
                      color: "from-cyan-400 to-teal-500",
                      score: "A",
                      scoreColor: "from-blue-400 to-indigo-500"
                    }
                  ].map((edu, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index, duration: 0.6 }}
                      viewport={{ once: true }}
                      className="group relative"
                    >
                      <div className="flex items-start gap-6 p-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl">
                        {/* Timeline dot */}
                        <div className="flex-shrink-0 relative">
                          <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${edu.color} ring-4 ring-white/20 group-hover:ring-white/40 transition-all duration-300`}></div>
                          {index < 4 && (
                            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-0.5 h-8 bg-gradient-to-b from-white/20 to-transparent"></div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                              <h4 className="font-heading text-xl md:text-2xl text-white group-hover:text-amber-100 transition-colors tracking-tight">
                                {edu.institution}
                              </h4>
                              {/* Score Badge */}
                              <div className="flex items-center gap-2">
                                <div className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r ${edu.scoreColor} text-white shadow-lg ring-2 ring-white/20 group-hover:ring-white/40 transition-all duration-300`}>
                                  <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                  </svg>
                                  {edu.score}
                                </div>
                              </div>
                            </div>
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${edu.color} text-white shadow-lg`}>
                              {edu.type}
                            </span>
                          </div>
                          <p className="font-body text-lg text-gray-200/90 group-hover:text-gray-100 transition-colors mb-3 tracking-wide">
                            {edu.degree}
                          </p>
                          <p className="font-mono text-sm text-gray-400 group-hover:text-gray-300 transition-colors tracking-wider">
                            {edu.period}
                          </p>
                        </div>

                        {/* Hover effect overlay */}
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Education Summary */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-purple-500/10 to-indigo-500/10 border border-purple-500/20"
                >
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-yellow-400 to-amber-500"></div>
                      <span className="font-mono text-sm text-yellow-300">Excellence</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-emerald-400 to-green-500"></div>
                      <span className="font-mono text-sm text-emerald-300">Achievement</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-400 to-indigo-500"></div>
                      <span className="font-mono text-sm text-blue-300">Innovation</span>
                    </div>
                  </div>
                  <p className="font-body text-gray-200/90 text-center text-lg tracking-wide">
                    <span className="text-purple-300 font-semibold">5+ years</span> of continuous learning journey with 
                    <span className="text-yellow-300 font-semibold"> outstanding academic performance</span> across 
                    <span className="text-indigo-300 font-semibold"> technology</span>, 
                    <span className="text-cyan-300 font-semibold"> cybersecurity</span>, and 
                    <span className="text-amber-300 font-semibold"> business management</span>
                  </p>
                  <div className="flex justify-center mt-4">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-400/20 to-yellow-500/20 border border-amber-400/30">
                      <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="font-semibold text-amber-300">Consistent High Achiever</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};
