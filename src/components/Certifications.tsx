import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Certifications() {
  return (
    <section id="certifications" className="relative scroll-mt-20 border-t border-white/[0.06] py-16 sm:py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-8 xl:px-10">
        <SectionHeading
          index="05"
          eyebrow="Certifications"
          title="Verified credentials and completed coursework."
          description="Only genuine, earned certificates appear here. This section intentionally avoids placeholder achievements."
        />

        {CERTIFICATIONS.length > 0 ? (
          <div className="mt-14 grid grid-cols-1 gap-6 md:auto-rows-fr md:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="glass-panel flex h-full flex-col rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <Award className="h-5 w-5 text-[#00D4FF]" />
                    <span className="font-mono text-xs tabular-nums text-[#A1A1AA]">
                      {cert.date}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#A1A1AA]">{cert.issuer}</p>
                </div>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#00D4FF] hover:underline"
                  >
                    Verify Credential
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </motion.article>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel mt-12 flex flex-col items-start gap-5 rounded-3xl p-6 sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:p-10"
          >
            <div className="flex min-w-0 items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#7657FF]/12 text-[#C4B5FD]">
                <Award className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-lg font-semibold text-white">
                  No certifications added yet
                </h3>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#A1A1AA]">
                  Verified certificates in Python, Artificial Intelligence, Generative AI, or full-stack
                  development will be published here once earned.
                </p>
              </div>
            </div>
            <p className="max-w-full break-all font-mono text-xs text-[#A1A1AA] sm:shrink-0">
              src/data/portfolioData.ts
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
