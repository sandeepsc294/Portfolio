import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { getEmailComposeUrl, PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.roleTitles.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!socialNotice) return;
    const timer = window.setTimeout(() => setSocialNotice(null), 4000);
    return () => window.clearTimeout(timer);
  }, [socialNotice]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleUnconfiguredSocial = (label: string) => {
    setSocialNotice(
      `${label} URL is not configured yet. Add your real link in src/data/portfolioData.ts.`
    );
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-x-clip pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-24"
    >
      {/* Subtle architectural background & ambient lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-architectural-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_38%,#000_40%,transparent_100%)]" />
        <div className="absolute -top-24 left-[12%] h-[420px] w-[420px] rounded-full bg-[#7657FF]/18 blur-[120px]" />
        <div className="absolute right-[6%] top-[18%] h-[380px] w-[380px] rounded-full bg-[#00D4FF]/14 blur-[120px]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 items-center md:grid-cols-[minmax(0,1fr)_260px] md:gap-x-8 lg:grid-cols-12 lg:gap-x-12">
          {/* LEFT COLUMN: contents on mobile/tablet so portrait/top/bottom reorder cleanly; single flex column on desktop for zero gap */}
          <div className="contents lg:col-span-7 lg:flex lg:flex-col lg:justify-center">
            {/* NAME, HEADLINE & ROLE */}
            <div className="order-2 flex min-w-0 flex-col items-center justify-center text-center md:order-none md:col-start-1 md:row-start-1 md:items-start md:text-left">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mb-3 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 text-xs font-medium tracking-wide text-[#C4B5FD] sm:mb-4 md:mb-5 md:justify-start lg:mb-6"
              >
                <span>{PERSONAL_INFO.availabilityLabel}</span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="text-[#A1A1AA]">
                  {PERSONAL_INFO.educationShort}
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-base font-medium tracking-tight text-white/90 sm:text-lg lg:text-xl"
              >
                {PERSONAL_INFO.fullName}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-gradient-brand mt-2 max-w-2xl text-[clamp(2rem,7.8vw,2.85rem)] font-bold leading-[1.08] tracking-[-0.03em] sm:mt-3 md:text-[clamp(2.25rem,5.2vw,4.35rem)]"
              >
                {PERSONAL_INFO.headline}
              </motion.h1>

              {/* Animated Role Switcher */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 flex w-full flex-col items-center gap-0.5 sm:mt-4 sm:h-7 sm:flex-row sm:items-center sm:justify-center sm:gap-3 md:justify-start lg:mt-4"
              >
                <span className="shrink-0 text-xs text-[#A1A1AA] sm:text-sm">Focused on</span>
                <div className="relative min-h-[1.6rem] w-full overflow-hidden sm:h-7 sm:w-auto sm:min-w-[210px] md:flex-1">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={PERSONAL_INFO.roleTitles[roleIndex]}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                      className="block text-center font-display text-base font-semibold leading-snug text-[#00D4FF] sm:flex sm:h-7 sm:items-center sm:justify-center sm:whitespace-nowrap sm:text-lg md:absolute md:inset-y-0 md:left-0 md:justify-start"
                    >
                      {PERSONAL_INFO.roleTitles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>

            {/* INTRO, BUTTONS & SOCIALS */}
            <div className="order-3 mt-3.5 flex min-w-0 flex-col items-center text-center sm:mt-4 md:order-none md:col-span-2 md:col-start-1 md:row-start-2 md:mt-6 md:items-start md:text-left lg:mt-4">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-[58ch] text-sm leading-[1.7] text-[#A1A1AA] sm:text-[1.02rem] md:max-w-[60ch] lg:text-[1.05rem]"
              >
                {PERSONAL_INFO.introduction}
              </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 flex w-full max-w-xs flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5 md:justify-start lg:mt-8"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex min-h-[46px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#7657FF] to-[#5B3FE4] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_32px_rgba(118,87,255,0.32)] transition-all duration-200 hover:translate-y-[-1px] hover:brightness-110 sm:w-auto"
              >
                Explore Projects
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('resume')}
                className="inline-flex min-h-[46px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/12 bg-[#0B1020]/75 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-all duration-200 hover:border-[#00D4FF]/50 hover:bg-[#11182D] sm:w-auto"
              >
                <Download className="h-4 w-4 text-[#00D4FF]" />
                Download Resume
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 flex w-full flex-wrap items-center justify-center gap-2.5 sm:gap-3 md:justify-start lg:mt-8"
            >
              {SOCIAL_LINKS.githubUrl ? (
                <a
                  href={SOCIAL_LINKS.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0B1020]/70 text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
                >
                  <Github className="h-[18px] w-[18px]" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleUnconfiguredSocial('GitHub')}
                  aria-label="GitHub profile (not yet configured)"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0B1020]/70 text-[#A1A1AA] transition-colors hover:border-[#7657FF]/45 hover:text-white"
                >
                  <Github className="h-[18px] w-[18px]" />
                </button>
              )}

              {SOCIAL_LINKS.linkedinUrl ? (
                <a
                  href={SOCIAL_LINKS.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0B1020]/70 text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
                >
                  <Linkedin className="h-[18px] w-[18px]" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleUnconfiguredSocial('LinkedIn')}
                  aria-label="LinkedIn profile (not yet configured)"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0B1020]/70 text-[#A1A1AA] transition-colors hover:border-[#7657FF]/45 hover:text-white"
                >
                  <Linkedin className="h-[18px] w-[18px]" />
                </button>
              )}

              <a
                href={getEmailComposeUrl('Portfolio Inquiry')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Email ${SOCIAL_LINKS.email}`}
                className="inline-flex h-11 min-w-0 max-w-full items-center gap-2.5 rounded-xl border border-white/10 bg-[#0B1020]/70 px-3.5 text-xs text-[#A1A1AA] transition-colors hover:border-[#00D4FF]/45 hover:text-white sm:px-4 sm:text-sm"
              >
                <Mail className="h-[18px] w-[18px] shrink-0 text-[#00D4FF]" />
                <span className="min-w-0 truncate">{SOCIAL_LINKS.email}</span>
              </a>
            </motion.div>

            <AnimatePresence>
              {socialNotice && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  role="status"
                  className="mt-3 text-xs text-[#C4B5FD]"
                >
                  {socialNotice}
                </motion.p>
              )}
            </AnimatePresence>
            </div>
          </div>

          {/* PORTRAIT: prominent centered frame on top for phones, right side for tablet & desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 mb-6 flex flex-col items-center justify-center sm:mb-7 md:order-none md:col-start-2 md:row-start-1 md:mb-0 md:items-end lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:self-center"
          >
            <div className="group relative w-full max-w-[235px] min-[375px]:max-w-[260px] sm:max-w-[295px] md:max-w-none lg:max-w-[420px]">
              {/* Subtle ambient purple & cyan halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[30px] bg-[radial-gradient(circle_at_22%_18%,rgba(118,87,255,0.45),transparent_58%),radial-gradient(circle_at_78%_84%,rgba(0,212,255,0.36),transparent_56%)] opacity-65 blur-2xl transition-opacity duration-500 group-hover:opacity-95 lg:-inset-4 lg:rounded-[34px]"
              />

              {/* Sophisticated gradient hairline border wrapper */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-[23px] bg-gradient-to-br from-[#7657FF]/60 via-white/15 to-[#00D4FF]/55 p-[1px] shadow-[0_22px_60px_rgba(0,0,0,0.65)] transition-all duration-300 group-hover:from-[#7657FF]/85 group-hover:via-white/25 group-hover:to-[#00D4FF]/80 lg:rounded-[28px] lg:shadow-[0_28px_80px_rgba(0,0,0,0.68)]"
              >
                <div className="rounded-[22px] bg-[#0B1020]/90 p-2 backdrop-blur-xl lg:rounded-[27px] lg:p-2.5">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-gradient-to-b from-[#0E152C] via-[#0B1020] to-[#050816] lg:rounded-[20px]">
                    {PERSONAL_INFO.profileImagePath && !imageError && (
                      <img
                        src={PERSONAL_INFO.profileImagePath}
                        alt={PERSONAL_INFO.fullName}
                        onError={() => setImageError(true)}
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Full-width quiet metadata row below split */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-8 text-center sm:mt-14 md:grid-cols-4 md:text-left"
        >
          <div>
            <p className="text-xs text-[#A1A1AA]">Program</p>
            <p className="mt-1.5 font-display text-sm font-semibold text-white sm:text-base">
              BCA Undergraduate
            </p>
          </div>
          <div>
            <p className="text-xs text-[#A1A1AA]">Timeline</p>
            <p className="mt-1.5 font-mono text-sm font-medium tabular-nums text-white sm:text-base">
              {PERSONAL_INFO.educationDuration}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#A1A1AA]">Academic Standing</p>
            <p className="mt-1.5 font-mono text-sm font-medium tabular-nums text-white sm:text-base">
              CGPA {PERSONAL_INFO.cgpa}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#A1A1AA]">Core Focus</p>
            <p className="mt-1.5 font-display text-sm font-semibold text-white sm:text-base">
              Python · AI · Full Stack
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
