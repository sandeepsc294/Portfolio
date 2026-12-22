import { motion } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`mb-4 flex items-center gap-3 text-xs tracking-wide text-[#A1A1AA] ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="font-mono tabular-nums text-[#00D4FF]">{index}.</span>
        <span aria-hidden="true" className="h-px w-6 bg-white/15" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-[1.7rem] leading-[1.18] font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">{description}</p>
      )}
    </motion.div>
  );
}
