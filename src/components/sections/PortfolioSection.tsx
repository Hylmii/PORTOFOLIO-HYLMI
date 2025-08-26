'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Section } from '../ui/Section';
import { SectionTitle } from '../ui/SectionTitle';
import { Button } from '../ui/Button';
import { projects, experiences } from '@/data/portfolio';

// Live Projects Data (Present positions)
const liveProjects = [
  {
    id: 'live-1',
    title: 'International Development Initiative',
    company: 'ASEAN Youth Advocates Network',
    position: 'Project Manager',
    status: 'Actively Managing',
    progress: 75,
    impact: '$2M+ Budget • 10 Countries • 500+ Participants',
    description: 'Leading cross-cultural collaboration and youth development programs across ASEAN region',
    nextMilestone: 'Q1 2026: Regional Summit & Policy Recommendations',
    technologies: ['International Relations', 'Program Management', 'Policy Development'],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'live-2', 
    title: 'Sharia Capital Market Expansion',
    company: 'Indonesia Stock Exchange',
    position: 'Investor Ambassador',
    status: 'Growing Network',
    progress: 60,
    impact: '40% Market Growth • 2,000+ Educated Investors • $5M+ Investments',
    description: 'Pioneering Islamic finance education and building Indonesia\'s largest Sharia investment community',
    nextMilestone: 'Q4 2025: National Sharia Investment Conference',
    technologies: ['Islamic Finance', 'Community Building', 'Financial Education'],
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 'live-3',
    title: 'Global Software Development Hub',
    company: 'DevSquad', 
    position: 'Project Manager',
    status: 'Scaling Operations',
    progress: 85,
    impact: '50+ Projects • 98% Satisfaction • $2M+ Revenue',
    description: 'Managing international software development projects with teams across 15+ countries',
    nextMilestone: 'Q1 2026: AI-Powered Project Management Platform Launch',
    technologies: ['Agile/Scrum', 'International Teams', 'Software Development'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 'live-4',
    title: 'Sustainable F&B Innovation',
    company: 'Cafe & Angkringan Bawah Kabel',
    position: 'Founder & CEO',
    status: 'Expanding',
    progress: 70,
    impact: '200+ Daily Customers • 70% Waste Reduction • 12 Employees',
    description: 'Building sustainable traditional Indonesian cafe concept with modern business practices',
    nextMilestone: 'Q2 2026: Second Location & Franchise Model',
    technologies: ['Sustainable Business', 'Operations Management', 'Cultural Preservation'],
    color: 'from-orange-500 to-red-500'
  }
];
import { DevOpsIcons } from '../ui/DevOpsIcons';
import { BackgroundEffects } from '../ui/BackgroundEffects';

export const PortfolioSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const openModal = (projectId: string) => {
    setSelectedProject(projectId);
    // Save current scroll position
    const scrollY = window.scrollY;
    document.body.dataset.scrollY = scrollY.toString();
    
    // Lock body scroll with CSS class and position
    document.body.classList.add('modal-open');
    document.body.style.top = `-${scrollY}px`;
  };

  const closeModal = () => {
    setSelectedProject(null);
    
    // Restore body scroll
    document.body.classList.remove('modal-open');
    const scrollY = document.body.dataset.scrollY;
    document.body.style.top = '';
    
    // Restore scroll position
    if (scrollY) {
      window.scrollTo(0, parseInt(scrollY));
    }
  };

  // Cleanup: unlock scroll when component unmounts
  useEffect(() => {
    return () => {
      document.body.classList.remove('modal-open');
      document.body.style.top = '';
    };
  }, []);

  // Lock scroll when modal is open with CSS class
  useEffect(() => {
    if (selectedProject) {
      const scrollY = window.scrollY;
      document.body.dataset.scrollY = scrollY.toString();
      document.body.classList.add('modal-open');
      document.body.style.top = `-${scrollY}px`;
    } else {
      document.body.classList.remove('modal-open');
      const scrollY = document.body.dataset.scrollY;
      document.body.style.top = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY));
      }
    }
  }, [selectedProject]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };
    
    if (selectedProject) {
      document.addEventListener('keydown', handleEsc);
    }
    
    return () => {
      document.removeEventListener('keydown', handleEsc);
    };
  }, [selectedProject]);

  const selectedProjectData = projects.find(p => p.id === selectedProject);

  // Category data mapping from experiences with detailed project descriptions
  const getCategoryData = (categoryId: string) => {
    switch (categoryId) {
      case 'it-category':
        return {
          title: 'IT Solutions & Development',
          projects: [
            {
              id: 'it-1',
              title: 'Enterprise Digital Transformation Platform',
              company: 'PT Pertamina Gas Negara',
              position: 'IT Intern',
              duration: 'Feb 2024 - Feb 2025',
              description: 'Led the development of a comprehensive digital transformation platform that revolutionized internal workflows and enhanced operational efficiency across multiple departments.',
              achievements: [
                'Designed and implemented automated workflow system reducing manual processes by 60%',
                'Integrated legacy systems with modern cloud infrastructure',
                'Developed real-time monitoring dashboard for IT infrastructure',
                'Successfully migrated 15+ critical applications to cloud environment'
              ],
              technologies: ['Cloud Computing', 'System Integration', 'DevOps', 'Infrastructure Management'],
              impact: 'Improved overall system efficiency by 45% and reduced operational costs by $200K annually',
              scope: 'Enterprise-level project affecting 500+ employees across 8 departments'
            },
            {
              id: 'it-2', 
              title: 'Agile Project Management Platform',
              company: 'DevSquad',
              position: 'Project Manager',
              duration: 'Aug 2019 - Present',
              description: 'Spearheaded the creation of a comprehensive project management platform that streamlined development workflows and enhanced team collaboration for international clients.',
              achievements: [
                'Successfully managed 50+ software development projects with 98% client satisfaction',
                'Implemented agile methodologies reducing project delivery time by 30%',
                'Built automated reporting system for real-time project tracking',
                'Established quality assurance protocols improving code quality by 40%'
              ],
              technologies: ['Agile/Scrum', 'Project Management Tools', 'CI/CD', 'Quality Assurance'],
              impact: 'Delivered $2M+ worth of projects on time and within budget',
              scope: 'International client base spanning 15+ countries across ASEAN region'
            },
            {
              id: 'it-3',
              title: 'Travel Platform Optimization System', 
              company: 'Traveloka',
              position: 'Project Intern',
              duration: 'Oct 2023 - Jun 2024',
              description: 'Developed advanced optimization algorithms and user experience enhancements for Southeast Asia\'s leading travel platform, focusing on performance and scalability.',
              achievements: [
                'Optimized search algorithms reducing query response time by 50%',
                'Implemented A/B testing framework for feature validation',
                'Designed user analytics dashboard providing actionable insights',
                'Contributed to mobile app performance improvements affecting millions of users'
              ],
              technologies: ['Mobile Development', 'Analytics', 'Performance Optimization', 'A/B Testing'],
              impact: 'Enhanced user experience for 60M+ active users across Southeast Asia',
              scope: 'Platform serving 8 countries with 40M+ monthly transactions'
            },
            {
              id: 'it-4',
              title: 'Cross-Cultural Project Coordination Platform',
              company: 'ASEAN Youth Advocates Network',
              position: 'Project Manager',
              duration: 'May 2024 - Present',
              description: 'Designed and implemented a sophisticated project coordination platform facilitating seamless collaboration between international teams and stakeholders across ASEAN countries.',
              achievements: [
                'Coordinated 20+ international projects across 10 ASEAN countries',
                'Developed multilingual communication protocols increasing efficiency by 35%',
                'Created resource allocation system optimizing budget utilization',
                'Established best practices for remote team management in multicultural environments'
              ],
              technologies: ['International Collaboration', 'Resource Management', 'Multilingual Systems', 'Remote Leadership'],
              impact: 'Facilitated $1.5M+ in international project funding and partnerships',
              scope: 'Network spanning 10 countries with 500+ active participants'
            }
          ]
        };
      case 'cybersecurity-category':
        return {
          title: 'Cybersecurity & Risk Management',
          projects: [
            {
              id: 'cyber-1',
              title: 'Enterprise Security Infrastructure Overhaul',
              company: 'PT Altimeda Cipta Visitama',
              position: 'Cyber Security Analyst',
              duration: 'Oct 2022 - May 2023',
              description: 'Architected and implemented a comprehensive cybersecurity framework that transformed the company\'s security posture and established industry-leading protection protocols.',
              achievements: [
                'Enhanced overall cybersecurity posture by 40% through strategic security implementations',
                'Conducted comprehensive security audits identifying and resolving 150+ vulnerabilities',
                'Implemented advanced threat detection systems reducing security incidents by 75%',
                'Developed incident response protocols achieving 99.9% uptime for critical systems'
              ],
              technologies: ['Penetration Testing', 'Threat Analysis', 'Security Auditing', 'Incident Response'],
              impact: 'Prevented potential security breaches saving estimated $500K in damages',
              scope: 'Enterprise security covering 200+ endpoints and 50+ critical applications'
            },
            {
              id: 'cyber-2',
              title: 'Global Security Intelligence Platform',
              company: 'Google',
              position: 'Security Analyst',
              duration: 'Apr 2020 - Jul 2022',
              description: 'Contributed to Google\'s global security intelligence platform, focusing on threat detection, analysis, and response for protecting billions of users worldwide.',
              achievements: [
                'Analyzed and mitigated security threats across global infrastructure serving 4B+ users',
                'Developed automated threat detection algorithms improving response time by 60%',
                'Collaborated with international security teams on advanced threat intelligence',
                'Contributed to major security initiatives protecting critical Google services'
              ],
              technologies: ['Threat Intelligence', 'Machine Learning Security', 'Global Infrastructure', 'Advanced Analytics'],
              impact: 'Protected billions of users from sophisticated cyber threats',
              scope: 'Global security operations covering 190+ countries and territories'
            },
            {
              id: 'cyber-3',
              title: 'Academic Security Research Initiative',
              company: 'Bina Nusantara University',
              position: 'Research Assistant',
              duration: 'Sep 2022 - Jan 2023',
              description: 'Led cutting-edge cybersecurity research focusing on emerging threats and innovative defense mechanisms, contributing to academic publications and industry best practices.',
              achievements: [
                'Conducted advanced research on AI-powered security threats and countermeasures',
                'Published findings in peer-reviewed cybersecurity journals',
                'Developed novel algorithms for detecting zero-day exploits',
                'Presented research at international cybersecurity conferences'
              ],
              technologies: ['Security Research', 'AI/ML Security', 'Academic Publishing', 'Threat Modeling'],
              impact: 'Research findings adopted by 5+ major cybersecurity vendors',
              scope: 'Academic research with industry applications affecting global security standards'
            }
          ]
        };
      case 'business-category':
        return {
          title: 'Business Development & Strategy',
          projects: [
            {
              id: 'biz-1',
              title: 'Strategic Business Expansion Initiative',
              company: 'PT Altimeda Cipta Visitama',
              position: 'Business Development',
              duration: 'Oct 2022 - May 2023',
              description: 'Orchestrated a comprehensive business expansion strategy that opened new markets, established strategic partnerships, and drove significant revenue growth through innovative market penetration approaches.',
              achievements: [
                'Successfully expanded business partnerships by 60% through strategic relationship building',
                'Generated $800K+ in new revenue streams through innovative partnership models',
                'Developed comprehensive market analysis framework identifying 12 new growth opportunities',
                'Established strategic alliances with 25+ industry leaders across Southeast Asia'
              ],
              technologies: ['Market Analysis', 'Strategic Planning', 'Partnership Development', 'Revenue Optimization'],
              impact: 'Increased company market share by 35% and established presence in 3 new markets',
              scope: 'Regional expansion covering Indonesia, Malaysia, and Singapore markets'
            },
            {
              id: 'biz-2',
              title: 'Sharia Capital Market Education Platform',
              company: 'Indonesia Stock Exchange',
              position: 'Investor Ambassador, Sharia Capital Market',
              duration: 'Apr 2024 - Present',
              description: 'Pioneered an innovative education and outreach program that democratized access to Sharia-compliant investment opportunities and built a thriving community of ethical investors.',
              achievements: [
                'Increased Sharia capital market participation by 150% through targeted education programs',
                'Conducted 50+ educational workshops reaching 2,000+ potential investors',
                'Developed comprehensive Islamic finance curriculum adopted by 3 major universities',
                'Built network of 500+ Sharia-compliant investors generating $5M+ in investments'
              ],
              technologies: ['Financial Education', 'Community Building', 'Islamic Finance', 'Investor Relations'],
              impact: 'Contributed to 40% growth in Indonesian Sharia capital market participation',
              scope: 'National program affecting Islamic finance landscape across Indonesia'
            },
            {
              id: 'biz-3',
              title: 'Innovative F&B Business Model',
              company: 'Cafe & Angkringan Bawah Kabel',
              position: 'Founder',
              duration: 'May 2023 - Present',
              description: 'Founded and scaled a unique traditional Indonesian cafe concept that combines cultural heritage with modern business practices, creating a sustainable and profitable venture.',
              achievements: [
                'Built profitable business from zero to 200+ daily customers within 18 months',
                'Developed innovative menu featuring 30+ traditional dishes with modern presentation',
                'Implemented sustainable business practices reducing waste by 70%',
                'Created employment for 12+ local community members with fair wage structure'
              ],
              technologies: ['Business Operations', 'Sustainable Practices', 'Community Development', 'Hospitality Management'],
              impact: 'Generated $150K+ annual revenue while preserving Indonesian cultural heritage',
              scope: 'Local business with regional expansion plans and cultural impact'
            },
            {
              id: 'biz-4',
              title: 'International Youth Development Program',
              company: 'ASEAN Youth Advocates Network',
              position: 'Project Manager',
              duration: 'May 2024 - Present',
              description: 'Designed and executed a comprehensive youth development program that empowers young leaders across ASEAN countries through strategic initiatives and cross-cultural collaboration.',
              achievements: [
                'Managed $2M+ budget for youth development initiatives across 10 countries',
                'Developed leadership programs training 1,000+ young professionals annually',
                'Established mentorship network connecting 500+ youth with industry leaders',
                'Created sustainable funding model ensuring program continuity for 5+ years'
              ],
              technologies: ['Program Management', 'Leadership Development', 'International Relations', 'Sustainable Funding'],
              impact: 'Empowered 2,500+ young leaders contributing to regional economic development',
              scope: 'ASEAN-wide program with participants from all 10 member countries'
            }
          ]
        };
      default:
        return { title: '', projects: [] };
    }
  };

  const currentCategoryData = selectedProject ? getCategoryData(selectedProject) : null;

  return (
    <Section id="portfolio" className="relative overflow-hidden">
      {/* DevOps Icons Background */}
      <DevOpsIcons section="portfolio" size="md" />
      
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <BackgroundEffects variant="circuit" intensity="high" />
      </div>
      
      {/* Enhanced Portfolio DevOps Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950">
        {/* DevOps workflow visualization */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Deployment pipeline */}
          <svg className="absolute top-20 left-10 w-full h-32 opacity-10">
            <motion.path
              d="M50,60 Q200,20 350,60 T650,60 T950,60"
              stroke="rgba(59, 130, 246, 0.3)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, repeat: Infinity, repeatType: "loop" }}
            />
            {/* Pipeline nodes */}
            {[150, 300, 450, 600, 750].map((x, i) => (
              <motion.circle
                key={i}
                cx={x}
                cy="60"
                r="8"
                fill="rgba(6, 182, 212, 0.4)"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.4,
                  repeat: Infinity,
                }}
              />
            ))}
          </svg>

          {/* Floating DevOps artifacts */}
          {[
            { icon: '🐳', label: 'Docker', x: 10, y: 20 },
            { icon: '☸️', label: 'K8s', x: 70, y: 30 },
            { icon: '🔧', label: 'Jenkins', x: 30, y: 60 },
            { icon: '📊', label: 'Monitor', x: 80, y: 70 },
            { icon: '🚀', label: 'Deploy', x: 15, y: 80 }
          ].map((item, i) => (
            <motion.div
              key={item.label}
              className="absolute text-cyan-400/20 font-mono text-lg"
              style={{
                left: `${item.x}%`,
                top: `${item.y}%`
              }}
              animate={{
                y: [0, -15, 0],
                rotate: [0, 5, -5, 0],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {item.icon}
            </motion.div>
          ))}
        </div>
        
        {/* Git branch visualization */}
        <div className="absolute bottom-20 left-0 right-0 opacity-10">
          <svg className="w-full h-24">
            <motion.path
              d="M0,12 L1000,12"
              stroke="rgba(34, 197, 94, 0.3)"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 5, repeat: Infinity }}
            />
            <motion.path
              d="M200,12 Q300,40 400,12"
              stroke="rgba(168, 85, 247, 0.3)"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1, duration: 3, repeat: Infinity }}
            />
            {/* Commits */}
            {[100, 300, 500, 700, 900].map((x, i) => (
              <motion.circle
                key={i}
                cx={x}
                cy="12"
                r="4"
                fill="rgba(34, 197, 94, 0.5)"
                animate={{
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  duration: 1.5,
                  delay: i * 0.8,
                  repeat: Infinity,
                }}
              />
            ))}
          </svg>
        </div>

        {/* Hexagonal pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.1) 2px, transparent 2px),
              linear-gradient(30deg, transparent 24%, rgba(168, 85, 247, 0.05) 25%, rgba(168, 85, 247, 0.05) 26%, transparent 27%, transparent 74%, rgba(168, 85, 247, 0.05) 75%, rgba(168, 85, 247, 0.05) 76%, transparent 77%)
            `,
            backgroundSize: '40px 40px, 60px 60px'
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
            title="Projects & Achievements"
            subtitle="Showcasing innovative solutions in IT and Business"
          />

        {/* Live Projects Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          {/* Live Projects Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-full mb-4 backdrop-blur-sm"
            >
              <motion.div 
                className="w-3 h-3 bg-green-400 rounded-full"
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [1, 0.7, 1]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              ></motion.div>
              <span className="text-green-300 font-medium text-lg">Live Projects in Progress</span>
              <motion.div 
                className="w-3 h-3 bg-green-400 rounded-full"
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [1, 0.7, 1]
                }}
                transition={{ 
                  duration: 2,
                  delay: 1,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              ></motion.div>
            </motion.div>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Currently leading multiple high-impact initiatives that are actively shaping industries and communities
            </p>
          </div>

          {/* Live Projects Grid */}
          <div className="relative">
            {/* Background decoration with floating elements */}
            <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 via-blue-500/5 to-purple-500/5 rounded-3xl blur-3xl"></div>
            
            {/* Floating decorative elements */}
            <motion.div
              className="absolute -top-4 -left-4 w-8 h-8 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-20"
              animate={{
                y: [0, -20, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute -top-2 right-10 w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full opacity-15"
              animate={{
                y: [0, -15, 0],
                x: [0, 10, 0],
                rotate: [0, -180, -360],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute -bottom-4 -right-4 w-10 h-10 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full opacity-10"
              animate={{
                y: [0, 25, 0],
                rotate: [0, -90, 0],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            <div className="relative bg-slate-800/30 backdrop-blur-xl border border-gray-500/20 rounded-3xl p-8 shadow-2xl overflow-hidden">
              {/* Inner glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5 rounded-3xl"></div>
              
              <div className="relative space-y-6 max-h-96 overflow-y-auto custom-scrollbar pr-4">
                {liveProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02, x: 10 }}
                    className="group relative p-6 bg-gradient-to-r from-slate-800/60 to-slate-700/40 border border-gray-600/20 rounded-2xl hover:border-gray-400/40 transition-all duration-500 cursor-pointer backdrop-blur-sm"
                  >
                    {/* Project Status Indicator */}
                    <div className="absolute -top-2 -right-2 flex items-center gap-2">
                      <div className={`px-3 py-1 bg-gradient-to-r ${project.color} rounded-full text-white text-xs font-bold shadow-lg`}>
                        {project.status}
                      </div>
                    </div>

                    {/* Animated Progress Bar */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700/50 rounded-b-2xl overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${project.color}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${project.progress}%` }}
                        transition={{ delay: index * 0.1 + 0.5, duration: 1 }}
                      />
                    </div>

                    <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                      {/* Project Info */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-heading text-xl md:text-2xl text-gradient-accent mb-2 group-hover:text-white transition-colors">
                              {project.title}
                            </h3>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300 mb-3">
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 bg-gradient-to-r ${project.color} rounded-full`}></div>
                                <span className="font-medium">{project.company}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-cyan-300">•</span>
                                <span>{project.position}</span>
                              </div>
                            </div>
                          </div>
                          
                          {/* Progress Circle */}
                          <div className="relative w-16 h-16 flex-shrink-0">
                            <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 64 64">
                              <circle
                                cx="32"
                                cy="32"
                                r="28"
                                stroke="rgba(107, 114, 128, 0.3)"
                                strokeWidth="4"
                                fill="none"
                              />
                              <motion.circle
                                cx="32"
                                cy="32"
                                r="28"
                                stroke="url(#gradient)"
                                strokeWidth="4"
                                fill="none"
                                strokeLinecap="round"
                                initial={{ pathLength: 0 }}
                                whileInView={{ pathLength: project.progress / 100 }}
                                transition={{ delay: index * 0.1 + 0.5, duration: 1 }}
                                style={{ pathLength: project.progress / 100 }}
                              />
                              <defs>
                                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                  <stop offset="0%" stopColor="#06b6d4" />
                                  <stop offset="100%" stopColor="#3b82f6" />
                                </linearGradient>
                              </defs>
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-white font-bold text-sm">{project.progress}%</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-gray-200 mb-4 leading-relaxed">
                          {project.description}
                        </p>

                        {/* Impact Metrics */}
                        <div className="mb-4 p-3 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-xl">
                          <h4 className="text-blue-300 font-semibold text-sm mb-1 flex items-center gap-2">
                            <span>📊</span> Current Impact
                          </h4>
                          <p className="text-gray-200 text-sm">{project.impact}</p>
                        </div>

                        {/* Next Milestone */}
                        <div className="mb-4 p-3 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-xl">
                          <h4 className="text-green-300 font-semibold text-sm mb-1 flex items-center gap-2">
                            <span>🎯</span> Next Milestone
                          </h4>
                          <p className="text-gray-200 text-sm">{project.nextMilestone}</p>
                        </div>

                        {/* Technologies */}
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, i) => (
                            <motion.span
                              key={i}
                              initial={{ opacity: 0, scale: 0 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              transition={{ delay: index * 0.1 + i * 0.05 }}
                              className={`px-3 py-1 bg-gradient-to-r ${project.color}/20 text-white text-xs rounded-full border border-gray-500/30 hover:border-gray-400/60 transition-all`}
                            >
                              {tech}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Floating elements for visual appeal */}
                    <div className={`absolute -top-2 -left-2 w-4 h-4 bg-gradient-to-r ${project.color} rounded-full opacity-20 group-hover:opacity-40 transition-opacity`}></div>
                    <div className={`absolute -bottom-2 -right-2 w-3 h-3 bg-gradient-to-r ${project.color} rounded-full opacity-15 group-hover:opacity-30 transition-opacity`}></div>
                  </motion.div>
                ))}
              </div>

              {/* Footer Summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mt-8 pt-6 border-t border-gray-600/30"
              >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div className="p-3 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl border border-blue-500/20">
                    <div className="text-2xl font-bold text-blue-400">{liveProjects.length}</div>
                    <div className="text-gray-300 text-xs">Active Projects</div>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-xl border border-green-500/20">
                    <div className="text-2xl font-bold text-green-400">4</div>
                    <div className="text-gray-300 text-xs">Industries</div>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/20">
                    <div className="text-2xl font-bold text-purple-400">15+</div>
                    <div className="text-gray-300 text-xs">Countries</div>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-xl border border-orange-500/20">
                    <div className="text-2xl font-bold text-orange-400">$4M+</div>
                    <div className="text-gray-300 text-xs">Total Impact</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>        {/* Category-based Portfolio */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* IT Category */}
          <motion.div
            initial={{ opacity: 0, y: 50, rotateX: -15 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ 
              delay: 0 * 0.15, 
              duration: 0.8,
              type: "spring",
              stiffness: 100 
            }}
            viewport={{ once: true }}
            whileHover={{ 
              y: -10,
              rotateY: 5,
              scale: 1.02,
              transition: { duration: 0.3 }
            }}
            className="bg-slate-800/40 backdrop-blur-md border border-cyan-500/20 rounded-2xl overflow-hidden shadow-2xl hover:shadow-cyan-500/20 hover:border-cyan-400/50 transition-all h-full flex flex-col group relative cursor-pointer"
            style={{ transformStyle: "preserve-3d" }}
            onClick={() => openModal('it-category')}
          >
            {/* Glowing border effect */}
            <motion.div
              className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/20 via-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              initial={false}
              animate={{
                background: [
                  "linear-gradient(45deg, rgba(6, 182, 212, 0.2), rgba(59, 130, 246, 0.2), rgba(168, 85, 247, 0.2))",
                  "linear-gradient(45deg, rgba(168, 85, 247, 0.2), rgba(6, 182, 212, 0.2), rgba(59, 130, 246, 0.2))",
                  "linear-gradient(45deg, rgba(59, 130, 246, 0.2), rgba(168, 85, 247, 0.2), rgba(6, 182, 212, 0.2))"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Category Icon */}
            <div className="relative h-48 flex-shrink-0 overflow-hidden bg-gradient-to-br from-blue-600/20 to-cyan-600/20 flex items-center justify-center">
              <motion.div
                className="text-6xl"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                💻
              </motion.div>
              
              {/* Terminal-like corner */}
              <div className="absolute top-2 right-2 bg-slate-900/80 rounded px-2 py-1 font-mono text-xs text-green-400 opacity-0 group-hover:opacity-100 transition-opacity">
                $ explore...
              </div>
            </div>
            
            <div className="p-6 flex flex-col flex-grow relative">
              <motion.h3 
                className="font-heading text-xl md:text-2xl text-gradient-accent mb-2 tracking-tight"
                whileHover={{ color: "#67e8f9" }}
                transition={{ duration: 0.2 }}
              >
                IT Solutions
              </motion.h3>
              
              <p className="text-gray-200 mb-4 line-clamp-3 flex-grow [text-shadow:_1px_1px_2px_rgb(0_0_0)]">
                Comprehensive IT projects showcasing development, infrastructure, and system integration expertise across various technologies and platforms.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4 min-h-[2rem]">
                <motion.span
                  className="px-3 py-1 bg-cyan-900/30 text-cyan-100 text-xs rounded-full border border-cyan-500/30 hover:border-cyan-400/60 transition-all cursor-default"
                >
                  Development
                </motion.span>
                <motion.span
                  className="px-3 py-1 bg-cyan-900/30 text-cyan-100 text-xs rounded-full border border-cyan-500/30 hover:border-cyan-400/60 transition-all cursor-default"
                >
                  DevOps
                </motion.span>
                <motion.span
                  className="px-3 py-1 bg-cyan-900/30 text-cyan-100 text-xs rounded-full border border-cyan-500/30 hover:border-cyan-400/60 transition-all cursor-default"
                >
                  Infrastructure
                </motion.span>
              </div>

              <div className="flex gap-2 mt-auto">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1"
                >
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      openModal('it-category');
                    }}
                    size="sm"
                    className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-medium transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
                  >
                    View Projects
                  </Button>
                </motion.div>
              </div>
              
              {/* Progress indicator */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                style={{ transformOrigin: "left" }}
              />
            </div>
          </motion.div>

          {/* Cybersecurity Category */}
          <motion.div
            initial={{ opacity: 0, y: 50, rotateX: -15 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ 
              delay: 1 * 0.15, 
              duration: 0.8,
              type: "spring",
              stiffness: 100 
            }}
            viewport={{ once: true }}
            whileHover={{ 
              y: -10,
              rotateY: 5,
              scale: 1.02,
              transition: { duration: 0.3 }
            }}
            className="bg-slate-800/40 backdrop-blur-md border border-red-500/20 rounded-2xl overflow-hidden shadow-2xl hover:shadow-red-500/20 hover:border-red-400/50 transition-all h-full flex flex-col group relative cursor-pointer"
            style={{ transformStyle: "preserve-3d" }}
            onClick={() => openModal('cybersecurity-category')}
          >
            {/* Glowing border effect */}
            <motion.div
              className="absolute inset-0 rounded-2xl bg-gradient-to-r from-red-400/20 via-orange-500/20 to-yellow-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              initial={false}
              animate={{
                background: [
                  "linear-gradient(45deg, rgba(239, 68, 68, 0.2), rgba(245, 101, 101, 0.2), rgba(251, 146, 60, 0.2))",
                  "linear-gradient(45deg, rgba(251, 146, 60, 0.2), rgba(239, 68, 68, 0.2), rgba(245, 101, 101, 0.2))",
                  "linear-gradient(45deg, rgba(245, 101, 101, 0.2), rgba(251, 146, 60, 0.2), rgba(239, 68, 68, 0.2))"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Category Icon */}
            <div className="relative h-48 flex-shrink-0 overflow-hidden bg-gradient-to-br from-red-600/20 to-orange-600/20 flex items-center justify-center">
              <motion.div
                className="text-6xl"
                whileHover={{ scale: 1.1, rotate: -5 }}
                transition={{ duration: 0.3 }}
              >
                🛡️
              </motion.div>
              
              {/* Terminal-like corner */}
              <div className="absolute top-2 right-2 bg-slate-900/80 rounded px-2 py-1 font-mono text-xs text-green-400 opacity-0 group-hover:opacity-100 transition-opacity">
                $ secure...
              </div>
            </div>
            
            <div className="p-6 flex flex-col flex-grow relative">
              <motion.h3 
                className="font-heading text-xl md:text-2xl text-gradient-accent mb-2 tracking-tight"
                whileHover={{ color: "#f87171" }}
                transition={{ duration: 0.2 }}
              >
                Cybersecurity
              </motion.h3>
              
              <p className="text-gray-200 mb-4 line-clamp-3 flex-grow [text-shadow:_1px_1px_2px_rgb(0_0_0)]">
                Advanced cybersecurity initiatives including threat analysis, vulnerability assessments, and security protocol implementation to protect digital assets.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4 min-h-[2rem]">
                <motion.span
                  className="px-3 py-1 bg-red-900/30 text-red-100 text-xs rounded-full border border-red-500/30 hover:border-red-400/60 transition-all cursor-default"
                >
                  Penetration Testing
                </motion.span>
                <motion.span
                  className="px-3 py-1 bg-red-900/30 text-red-100 text-xs rounded-full border border-red-500/30 hover:border-red-400/60 transition-all cursor-default"
                >
                  Risk Assessment
                </motion.span>
                <motion.span
                  className="px-3 py-1 bg-red-900/30 text-red-100 text-xs rounded-full border border-red-500/30 hover:border-red-400/60 transition-all cursor-default"
                >
                  Security Analysis
                </motion.span>
              </div>

              <div className="flex gap-2 mt-auto">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1"
                >
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      openModal('cybersecurity-category');
                    }}
                    size="sm"
                    className="w-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-medium transition-all duration-300 shadow-lg hover:shadow-red-500/25"
                  >
                    View Projects
                  </Button>
                </motion.div>
              </div>
              
              {/* Progress indicator */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-400 to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                style={{ transformOrigin: "left" }}
              />
            </div>
          </motion.div>

          {/* Business Category */}
          <motion.div
            initial={{ opacity: 0, y: 50, rotateX: -15 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ 
              delay: 2 * 0.15, 
              duration: 0.8,
              type: "spring",
              stiffness: 100 
            }}
            viewport={{ once: true }}
            whileHover={{ 
              y: -10,
              rotateY: 5,
              scale: 1.02,
              transition: { duration: 0.3 }
            }}
            className="bg-slate-800/40 backdrop-blur-md border border-green-500/20 rounded-2xl overflow-hidden shadow-2xl hover:shadow-green-500/20 hover:border-green-400/50 transition-all h-full flex flex-col group relative cursor-pointer"
            style={{ transformStyle: "preserve-3d" }}
            onClick={() => openModal('business-category')}
          >
            {/* Glowing border effect */}
            <motion.div
              className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-400/20 via-emerald-500/20 to-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              initial={false}
              animate={{
                background: [
                  "linear-gradient(45deg, rgba(34, 197, 94, 0.2), rgba(16, 185, 129, 0.2), rgba(20, 184, 166, 0.2))",
                  "linear-gradient(45deg, rgba(20, 184, 166, 0.2), rgba(34, 197, 94, 0.2), rgba(16, 185, 129, 0.2))",
                  "linear-gradient(45deg, rgba(16, 185, 129, 0.2), rgba(20, 184, 166, 0.2), rgba(34, 197, 94, 0.2))"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Category Icon */}
            <div className="relative h-48 flex-shrink-0 overflow-hidden bg-gradient-to-br from-green-600/20 to-emerald-600/20 flex items-center justify-center">
              <motion.div
                className="text-6xl"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                📈
              </motion.div>
              
              {/* Terminal-like corner */}
              <div className="absolute top-2 right-2 bg-slate-900/80 rounded px-2 py-1 font-mono text-xs text-green-400 opacity-0 group-hover:opacity-100 transition-opacity">
                $ grow...
              </div>
            </div>
            
            <div className="p-6 flex flex-col flex-grow relative">
              <motion.h3 
                className="font-heading text-xl md:text-2xl text-gradient-accent mb-2 tracking-tight"
                whileHover={{ color: "#34d399" }}
                transition={{ duration: 0.2 }}
              >
                Business Development
              </motion.h3>
              
              <p className="text-gray-200 mb-4 line-clamp-3 flex-grow [text-shadow:_1px_1px_2px_rgb(0_0_0)]">
                Strategic business initiatives encompassing project management, market expansion, partnership development, and entrepreneurial ventures.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4 min-h-[2rem]">
                <motion.span
                  className="px-3 py-1 bg-green-900/30 text-green-100 text-xs rounded-full border border-green-500/30 hover:border-green-400/60 transition-all cursor-default"
                >
                  Project Management
                </motion.span>
                <motion.span
                  className="px-3 py-1 bg-green-900/30 text-green-100 text-xs rounded-full border border-green-500/30 hover:border-green-400/60 transition-all cursor-default"
                >
                  Strategy
                </motion.span>
                <motion.span
                  className="px-3 py-1 bg-green-900/30 text-green-100 text-xs rounded-full border border-green-500/30 hover:border-green-400/60 transition-all cursor-default"
                >
                  Leadership
                </motion.span>
              </div>

              <div className="flex gap-2 mt-auto">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1"
                >
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      openModal('business-category');
                    }}
                    size="sm"
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-medium transition-all duration-300 shadow-lg hover:shadow-green-500/25"
                  >
                    View Projects
                  </Button>
                </motion.div>
              </div>
              
              {/* Progress indicator */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-400 to-emerald-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                style={{ transformOrigin: "left" }}
              />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Modern Category Modal with Vertical Scroll */}
      {selectedProject && currentCategoryData && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 z-50"
          onClick={closeModal}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-slate-900/95 backdrop-blur-2xl border border-cyan-500/30 rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl shadow-cyan-500/20"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header with Glassmorphism Effect */}
            <div className="relative p-6 border-b border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10">
              <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
              <div className="relative flex justify-between items-center">
                <div>
                  <motion.h2 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="font-heading text-3xl md:text-4xl text-gradient-tech tracking-tight mb-2"
                  >
                    {currentCategoryData.title}
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-gray-300 text-lg"
                  >
                    {currentCategoryData.projects.length} Featured Projects
                  </motion.p>
                </div>
                
                <motion.button 
                  onClick={closeModal}
                  className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-cyan-300 hover:text-white transition-all duration-300 backdrop-blur-sm border border-white/10"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.button>
              </div>
            </div>

            {/* Scrollable Content Area */}
            <div className="overflow-y-auto max-h-[calc(90vh-140px)] custom-scrollbar">
              <div className="p-6 space-y-8">
                {currentCategoryData.projects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="relative group"
                  >
                    {/* Project Card with Advanced Styling */}
                    <div className="relative p-8 rounded-3xl bg-gradient-to-br from-slate-800/60 via-slate-700/40 to-slate-800/60 border border-gray-500/20 hover:border-cyan-400/50 transition-all duration-500 backdrop-blur-xl">
                      {/* Animated Background Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-blue-500/5 to-purple-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      {/* Floating Elements */}
                      <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
                      <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-15 group-hover:opacity-30 transition-opacity duration-500" />
                      
                      <div className="relative z-10">
                        {/* Project Header */}
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                          <div className="flex-1">
                            <motion.h3 
                              className="font-heading text-2xl md:text-3xl text-gradient-accent mb-3 tracking-tight"
                              whileHover={{ scale: 1.02 }}
                            >
                              {project.title}
                            </motion.h3>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300 mb-4">
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                                <span className="font-medium text-cyan-300">{project.company}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                                <span>{project.position}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                                <span>{project.duration}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Project Description */}
                        <div className="mb-6">
                          <p className="text-gray-200 text-lg leading-relaxed">
                            {project.description}
                          </p>
                        </div>

                        {/* Impact & Scope Section */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                          <motion.div 
                            className="p-5 rounded-2xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20"
                            whileHover={{ scale: 1.02 }}
                          >
                            <h4 className="font-bold text-green-300 mb-3 flex items-center gap-2">
                              <span className="text-xl">🎯</span>
                              Business Impact
                            </h4>
                            <p className="text-gray-200 text-sm leading-relaxed">
                              {project.impact}
                            </p>
                          </motion.div>

                          <motion.div 
                            className="p-5 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20"
                            whileHover={{ scale: 1.02 }}
                          >
                            <h4 className="font-bold text-blue-300 mb-3 flex items-center gap-2">
                              <span className="text-xl">🌍</span>
                              Project Scope
                            </h4>
                            <p className="text-gray-200 text-sm leading-relaxed">
                              {project.scope}
                            </p>
                          </motion.div>
                        </div>

                        {/* Key Achievements */}
                        <div className="mb-6">
                          <h4 className="font-bold text-gradient-accent mb-4 flex items-center gap-2 text-lg">
                            <span className="text-xl">🏆</span>
                            Key Achievements
                          </h4>
                          <div className="space-y-3">
                            {project.achievements.map((achievement, i) => (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: (index * 0.1) + (i * 0.05) }}
                                className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/40 border border-gray-600/20 hover:border-gray-500/40 transition-all duration-300"
                              >
                                <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                                <p className="text-gray-200 text-sm leading-relaxed">
                                  {achievement}
                                </p>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        {/* Technologies */}
                        <div>
                          <h4 className="font-bold text-gradient-accent mb-4 flex items-center gap-2 text-lg">
                            <span className="text-xl">⚡</span>
                            Technologies & Skills
                          </h4>
                          <div className="flex flex-wrap gap-3">
                            {project.technologies.map((tech, i) => (
                              <motion.span
                                key={i}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: (index * 0.1) + (i * 0.05) }}
                                whileHover={{ scale: 1.1, y: -2 }}
                                className="px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-100 text-sm rounded-full border border-cyan-500/30 hover:border-cyan-400/60 transition-all cursor-default backdrop-blur-sm"
                              >
                                {tech}
                              </motion.span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Connector Line (except for last item) */}
                    {index < currentCategoryData.projects.length - 1 && (
                      <div className="flex justify-center my-8">
                        <motion.div
                          className="w-1 h-12 bg-gradient-to-b from-cyan-500/50 via-blue-500/30 to-transparent rounded-full"
                          initial={{ height: 0 }}
                          animate={{ height: 48 }}
                          transition={{ delay: (index + 1) * 0.1 }}
                        />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Summary Footer */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: currentCategoryData.projects.length * 0.1 }}
                className="p-6 border-t border-cyan-500/20 bg-gradient-to-r from-slate-800/50 to-slate-700/50"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
                    <motion.div
                      className="text-3xl font-bold text-cyan-400 mb-2"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                    >
                      {currentCategoryData.projects.length}
                    </motion.div>
                    <div className="text-gray-300 text-sm font-medium">Major Projects</div>
                  </div>
                  
                  <div className="text-center p-4 rounded-2xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20">
                    <motion.div
                      className="text-3xl font-bold text-green-400 mb-2"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                    >
                      {currentCategoryData.projects.reduce((acc, proj) => acc + (proj.achievements?.length || 0), 0)}
                    </motion.div>
                    <div className="text-gray-300 text-sm font-medium">Key Achievements</div>
                  </div>
                  
                  <div className="text-center p-4 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20">
                    <motion.div
                      className="text-3xl font-bold text-purple-400 mb-2"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
                    >
                      {new Set(currentCategoryData.projects.map(p => p.company)).size}
                    </motion.div>
                    <div className="text-gray-300 text-sm font-medium">Organizations</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Legacy Project Modal (keep for backwards compatibility) */}
      {selectedProject && selectedProjectData && !currentCategoryData && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-hidden"
          onClick={closeModal}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-slate-900/95 backdrop-blur-md border border-blue-500/30 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h2 className="font-heading text-2xl md:text-3xl text-gradient-tech tracking-tight">
                  {selectedProjectData?.title}
                </h2>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="text-blue-300 hover:text-blue-200 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="relative h-64 mb-6 rounded-lg overflow-hidden">
                <Image
                  src={selectedProjectData.image}
                  alt={selectedProjectData.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* STAR Method */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h3 className="font-bold text-blue-900 dark:text-blue-100 mb-2">
                    🎯 Situation
                  </h3>
                  <p className="text-gray-200">
                    {selectedProjectData.situation}
                  </p>
                </div>

                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h3 className="font-bold text-green-900 dark:text-green-100 mb-2">
                    📋 Task
                  </h3>
                  <p className="text-gray-200">
                    {selectedProjectData.task}
                  </p>
                </div>

                <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                  <h3 className="font-bold text-yellow-900 dark:text-yellow-100 mb-2">
                    ⚡ Action
                  </h3>
                  <p className="text-gray-200">
                    {selectedProjectData.action}
                  </p>
                </div>

                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                  <h3 className="font-bold text-purple-900 dark:text-purple-100 mb-2">
                    🎉 Result
                  </h3>
                  <p className="text-gray-200">
                    {selectedProjectData.result}
                  </p>
                </div>
              </div>

              {/* Technologies */}
              <div className="mb-6">
                <h3 className="font-heading text-lg text-gradient-tech mb-3 tracking-tight">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProjectData.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-900/30 text-gray-200 text-sm rounded-full border border-blue-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                {selectedProjectData.liveUrl && (
                  <Button
                    onClick={() => window.open(selectedProjectData.liveUrl, '_blank')}
                    className="flex-1"
                  >
                    View Live Project
                  </Button>
                )}
                {selectedProjectData.githubUrl && (
                  <Button
                    onClick={() => window.open(selectedProjectData.githubUrl, '_blank')}
                    variant="outline"
                    className="flex-1"
                  >
                    View Source Code
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
      </div> {/* Close content wrapper */}
    </Section>
  );
};
