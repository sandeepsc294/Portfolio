import { motion } from 'framer-motion';
import { ABOUT_PILLARS, PERSONAL_INFO } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section id="about" className="relative scroll-mt-20 py-16 sm:py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <SectionHeading
              index="01"
              eyebrow="About Me"
              title="Building intelligent solutions through Software Development and Generative AI."
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 space-y-4 text-[0.98rem] leading-[1.75] text-[#A1A1AA]"
            >
              <p>
                I&apos;m a Bachelor of Computer Applications (BCA) student passionate about Software
                Development, Python Programming, Artificial Intelligence, and Generative AI
                Engineering.
              </p>
              <p>
                I enjoy building practical applications and exploring how modern software
                technologies and AI can solve real-world problems. My interests include backend
                development, API integration, Large Language Models (LLMs), and AI-powered
                applications.
              </p>
            </motion.div>

            {/* Career Interests List (clean unboxed typography) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 border-t border-white/[0.08] pt-6"
            >
              <h3 className="text-xs font-medium tracking-wide text-white">Career Interests</h3>
              <p className="mt-3 text-sm leading-[1.9] text-[#A1A1AA]">
                {PERSONAL_INFO.careerInterests.map((interest, idx) => (
                  <span key={interest}>
                    <span className="text-white/85">{interest}</span>
                    {idx < PERSONAL_INFO.careerInterests.length - 1 && (
                      <span aria-hidden="true" className="mx-2.5 text-[#7657FF]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </motion.div>
          </div>

          {/* Right Structured Pillars */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_PILLARS.map((pillar, idx) => (
              <motion.article
                key={pillar.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass-panel group flex flex-col rounded-2xl p-6 transition-colors duration-300 hover:border-white/20 sm:p-7"
              >
                <span className="font-mono text-xs tabular-nums text-[#00D4FF]">
                  {pillar.index}.
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-[#A1A1AA]">{pillar.body}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
