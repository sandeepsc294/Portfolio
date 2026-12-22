import { motion } from 'framer-motion';
import { EDUCATION_TIMELINE } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section
      id="education"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#0B1020]/35 py-16 sm:py-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-8 xl:px-10">
        <SectionHeading
          index="04"
          eyebrow="Education"
          title="Academic foundation."
          description="Building strong theoretical and practical fundamentals in computer applications."
        />

        <div className="relative mt-12 max-w-4xl pl-8 sm:mt-14 sm:pl-12">
          {/* Vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-px -translate-x-1/2 bg-gradient-to-b from-[#00D4FF] via-[#7657FF]/60 to-transparent sm:left-4"
          />

          <div className="space-y-10">
            {EDUCATION_TIMELINE.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-5 top-2 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border border-[#00D4FF]/60 bg-[#050816] sm:-left-8 sm:h-8 sm:w-8"
                >
                  <span className="h-2 w-2 rounded-full bg-[#00D4FF]" />
                </span>

                <div className="glass-panel rounded-2xl p-5 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <div>
                      {item.duration && (
                        <p className="font-mono text-xs tabular-nums text-[#00D4FF]">
                          {item.duration}
                        </p>
                      )}
                      <h3
                        className={`font-display text-xl font-bold text-white sm:text-2xl ${
                          item.duration ? 'mt-2' : ''
                        }`}
                      >
                        {item.degree}
                      </h3>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="text-xs text-[#A1A1AA]">{item.scoreLabel}</p>
                      <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-white">
                        {item.scoreValue}
                      </p>
                    </div>
                  </div>

                  {item.summary && (
                    <p className="mt-4 max-w-[65ch] text-sm leading-[1.75] text-[#A1A1AA] sm:text-[0.96rem]">
                      {item.summary}
                    </p>
                  )}

                  {item.focusAreas && item.focusAreas.length > 0 && (
                    <div className="mt-6 border-t border-white/[0.08] pt-5">
                      <h4 className="text-xs font-medium tracking-wide text-white/90">
                        Key Study Areas
                      </h4>
                      <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-sm text-[#A1A1AA] sm:grid-cols-2">
                        {item.focusAreas.map((area) => (
                          <li key={area} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#7657FF]"
                            />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
