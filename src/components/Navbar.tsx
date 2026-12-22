import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollMarker = window.scrollY + window.innerHeight * 0.3;
      let current = 'home';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollMarker >= top) {
            current = item.id;
          }
        }
      }

      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 40) {
        current = 'contact';
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav' : 'border-b border-transparent bg-[#050816]/40 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-5 sm:px-8 lg:px-8 xl:gap-6 xl:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display min-w-0 shrink-0 whitespace-nowrap text-[0.95rem] font-semibold tracking-tight text-white transition-opacity hover:opacity-85 sm:text-[1.05rem]"
        >
          {PERSONAL_INFO.fullName}
        </a>

        {/* Zone 2: Responsive single-line desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-3 lg:flex xl:gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative shrink-0 whitespace-nowrap py-1.5 text-[12.5px] font-medium transition-colors duration-200 xl:text-[13px] ${
                  isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-[#7657FF] to-[#00D4FF]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA + mobile drawer button */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#7657FF] to-[#5E42E8] px-4 py-2 text-[13px] font-medium text-white shadow-[0_0_24px_rgba(118,87,255,0.28)] transition-all duration-200 hover:brightness-110 sm:inline-flex"
          >
            Get in Touch
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0B1020]/80 text-white transition-colors hover:border-white/25 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-white/10 bg-[#050816]/95 px-4 pb-5 pt-3 backdrop-blur-xl sm:px-8 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex min-h-[44px] w-full items-center justify-between rounded-lg border-l-2 px-3.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border-[#00D4FF] bg-white/[0.08] text-white'
                        : 'border-transparent text-[#A1A1AA] hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#7657FF] to-[#5E42E8] px-4 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(118,87,255,0.22)] transition-all duration-200 hover:brightness-110"
            >
              Get in Touch
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
