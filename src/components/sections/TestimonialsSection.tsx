'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Section } from '../ui/Section';
import { SectionTitle } from '../ui/SectionTitle';
import { testimonials } from '@/data/portfolio';

export const TestimonialsSection: React.FC = () => {
  return (
    <Section id="testimonials" className="relative overflow-hidden">
      {/* Enhanced DevOps Testimonials Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-blue-950">
        {/* DevOps feedback network */}
        <div className="absolute inset-0 overflow-hidden">
          <svg className="w-full h-full opacity-10">
            {/* Feedback flow network */}
            <motion.path
              d="M100,150 Q300,100 500,150 T900,150"
              stroke="rgba(167, 139, 250, 0.3)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 6, repeat: Infinity, repeatType: "loop" }}
            />
            
            <motion.path
              d="M150,300 Q350,250 550,300 T950,300"
              stroke="rgba(59, 130, 246, 0.3)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 2, duration: 6, repeat: Infinity, repeatType: "loop" }}
            />

            {/* Feedback nodes */}
            {[200, 400, 600, 800].map((x, i) => (
              <motion.g key={i}>
                <motion.circle
                  cx={x}
                  cy={150 + (i % 2) * 150}
                  r="8"
                  fill="rgba(167, 139, 250, 0.4)"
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
                  y={185 + (i % 2) * 150}
                  textAnchor="middle"
                  className="fill-violet-400/50 text-xs font-mono"
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 2, delay: i * 0.5, repeat: Infinity }}
                >
                  {['👤', '💬', '⭐', '✅'][i]}
                </motion.text>
              </motion.g>
            ))}
          </svg>
        </div>

        {/* Floating testimonial elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[
            { icon: '💬', label: 'Feedback', x: 15, y: 20 },
            { icon: '⭐', label: 'Reviews', x: 85, y: 30 },
            { icon: '🤝', label: 'Trust', x: 10, y: 70 },
            { icon: '✨', label: 'Quality', x: 80, y: 80 },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              className="absolute text-center"
              style={{
                left: `${item.x}%`,
                top: `${item.y}%`
              }}
              animate={{
                y: [0, -15, 0],
                rotate: [0, 8, -8, 0],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 5 + i,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div className="text-2xl mb-1">{item.icon}</div>
              <div className="text-violet-400/40 text-xs font-mono">{item.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Network pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              radial-gradient(circle at 25% 25%, rgba(167, 139, 250, 0.1) 2px, transparent 2px),
              radial-gradient(circle at 75% 75%, rgba(59, 130, 246, 0.1) 2px, transparent 2px),
              linear-gradient(45deg, transparent 48%, rgba(167, 139, 250, 0.05) 49%, rgba(167, 139, 250, 0.05) 51%, transparent 52%)
            `,
            backgroundSize: '100px 100px, 100px 100px, 60px 60px'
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
          title="Testimonials"
          subtitle="What clients and colleagues say about working with me"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30, rotateX: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ 
                delay: index * 0.15, 
                duration: 0.8,
                type: "spring",
                stiffness: 100 
              }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -8,
                rotateY: 3,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="bg-slate-800/40 backdrop-blur-md border border-violet-500/20 rounded-2xl p-6 shadow-2xl hover:shadow-violet-500/20 hover:border-violet-400/50 transition-all relative overflow-hidden group"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Scanning effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-violet-400/10 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.8 }}
              />

              {/* Enhanced Quote Icon */}
              <motion.div 
                className="absolute -top-4 left-6"
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-violet-500/30">
                  <motion.svg
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <path
                      fillRule="evenodd"
                      d="M8 4a4 4 0 000 8v4a1 1 0 001 1h3a1 1 0 001-1v-4a4 4 0 00-4-4H8zM3 8a5 5 0 1010 0v4a2 2 0 01-2 2H9a2 2 0 01-2-2V8z"
                      clipRule="evenodd"
                    />
                  </motion.svg>
                </div>
              </motion.div>

              {/* Content */}
              <div className="pt-6 relative z-10">
                <motion.p 
                  className="text-gray-200 mb-6 italic leading-relaxed [text-shadow:_1px_1px_2px_rgb(0_0_0)]"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: (index * 0.1) + 0.3, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  "{testimonial.content}"
                </motion.p>

                {/* Author */}
                <motion.div 
                  className="flex items-center"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: (index * 0.1) + 0.5, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  {testimonial.avatar && (
                    <motion.div
                      className="relative w-12 h-12 mr-4"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-violet-400/30 shadow-lg">
                        <Image
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          fill
                          className="rounded-full object-cover"
                        />
                      </div>
                      <motion.div
                        className="absolute inset-0 rounded-full border-2 border-violet-400"
                        animate={{
                          scale: [1, 1.1, 1],
                          opacity: [0, 0.5, 0]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                      />
                    </motion.div>
                  )}
                  <div>
                    <motion.h4 
                      className="font-semibold text-amber-100 [text-shadow:_1px_1px_2px_rgb(0_0_0)]"
                      whileHover={{ color: "#c084fc" }}
                      transition={{ duration: 0.2 }}
                    >
                      {testimonial.name}
                    </motion.h4>
                    <motion.p 
                      className="text-sm text-violet-300"
                      whileHover={{ color: "#ddd6fe" }}
                      transition={{ duration: 0.2 }}
                    >
                      {testimonial.position} at {testimonial.company}
                    </motion.p>
                  </div>
                </motion.div>
              </div>

              {/* Enhanced Rating Stars */}
              <motion.div 
                className="flex mt-4 justify-center"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: (index * 0.1) + 0.7, duration: 0.6 }}
                viewport={{ once: true }}
              >
                {[...Array(5)].map((_, i) => (
                  <motion.svg
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current mx-0.5"
                    viewBox="0 0 20 20"
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: [0, 10, -10, 0]
                    }}
                    transition={{
                      duration: 2,
                      delay: i * 0.1,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </motion.svg>
                ))}
              </motion.div>

              {/* Progress indicator */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-400 via-purple-500 to-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                style={{ transformOrigin: "left" }}
              />
            </motion.div>
          ))}
        </div>

        {/* Add more testimonials CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-200 mb-4">
            Have you worked with me? I&apos;d love to hear your feedback!
          </p>
          <a
            href="#contact"
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
          >
            Share your experience
            <svg
              className="w-4 h-4 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </motion.div>
      </motion.div>
      </div> {/* Close content wrapper */}
    </Section>
  );
};
