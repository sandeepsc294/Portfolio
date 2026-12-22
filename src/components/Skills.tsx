import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Skills() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#0B1020]/35 py-16 sm:py-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-8 xl:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            eyebrow="Technical Skills"
            title="Technologies I work with and continuously explore to build practical software and intelligent applications."
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:auto-rows-fr md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const isLearning = category.emphasis === 'learning';
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass-panel flex h-full flex-col rounded-2xl p-6 transition-colors duration-300 hover:border-white/20 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isLearning ? 'text-[#C4B5FD]' : 'text-[#00D4FF]'
                      }`}
                    >
                      {category.index}.
                    </span>
                    <span className="text-xs text-[#A1A1AA]">
                      {isLearning ? 'Learning Focus' : 'Core Stack'}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-white">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {category.description}
                  </p>
                </div>

                {/* Clean hairline-separated item list (zero pills, zero fake bars) */}
                <ul className="mt-6 divide-y divide-white/[0.06] border-t border-white/[0.08]">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between py-2.5 text-sm font-medium text-white/90"
                    >
                      <span>{item}</span>
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          isLearning ? 'bg-[#7657FF]/80' : 'bg-[#00D4FF]/70'
                        }`}
                      />
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
