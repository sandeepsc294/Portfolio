import { ArrowUp } from 'lucide-react';
import { getEmailComposeUrl, NAV_ITEMS, PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';

export function Footer({ onOpenInbox }: { onOpenInbox?: () => void }) {
  const year = new Date().getFullYear();

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="no-print border-t border-white/[0.07] bg-[#050816] py-10 sm:py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:gap-8 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-8 xl:px-10">
        <div>
          <p className="font-display text-base font-semibold text-white">
            {PERSONAL_INFO.fullName}
          </p>
          <p className="mt-1 text-xs text-[#A1A1AA]">
            © {year} · {PERSONAL_INFO.educationShort} ({PERSONAL_INFO.educationDuration})
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {NAV_ITEMS.slice(0, 5).map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleScroll(item.id);
              }}
              className="whitespace-nowrap text-xs text-[#A1A1AA] transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
          {SOCIAL_LINKS.githubUrl && (
            <a
              href={SOCIAL_LINKS.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="whitespace-nowrap text-xs text-[#A1A1AA] transition-colors hover:text-white"
            >
              GitHub
            </a>
          )}
          {SOCIAL_LINKS.linkedinUrl && (
            <a
              href={SOCIAL_LINKS.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="whitespace-nowrap text-xs text-[#A1A1AA] transition-colors hover:text-white"
            >
              LinkedIn
            </a>
          )}
          <a
            href={getEmailComposeUrl('Portfolio Inquiry')}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap text-xs text-[#00D4FF] transition-opacity hover:opacity-80"
          >
            Email
          </a>
          {onOpenInbox && (
            <button
              type="button"
              onClick={onOpenInbox}
              className="whitespace-nowrap text-xs text-[#A1A1AA] transition-colors hover:text-[#00D4FF]"
            >
              Inbox
            </button>
          )}
        </nav>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="inline-flex h-10 w-fit shrink-0 items-center gap-2 rounded-lg border border-white/10 bg-[#0B1020] px-3.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
        >
          Back to Top
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
