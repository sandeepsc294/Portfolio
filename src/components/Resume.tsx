import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, Info, Printer, Upload } from 'lucide-react';
import {
  EDUCATION_TIMELINE,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
  getEmailComposeUrl,
  SOCIAL_LINKS,
} from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Resume() {
  const [pdfAvailable, setPdfAvailable] = useState<boolean | null>(null);
  const [customPdfUrl, setCustomPdfUrl] = useState<string | null>(null);
  const [customPdfName, setCustomPdfName] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    const checkResume = async () => {
      try {
        const res = await fetch(PERSONAL_INFO.resumePdfPath, { method: 'HEAD' });
        const contentType = res.headers.get('content-type') || '';
        if (active) {
          setPdfAvailable(res.ok && contentType.toLowerCase().includes('pdf'));
        }
      } catch {
        if (active) setPdfAvailable(false);
      }
    };
    checkResume();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (customPdfUrl) {
        URL.revokeObjectURL(customPdfUrl);
      }
    };
  }, [customPdfUrl]);

  const handleDownloadPdf = () => {
    const activeUrl = customPdfUrl ?? (pdfAvailable ? PERSONAL_INFO.resumePdfPath : null);
    if (activeUrl) {
      const link = document.createElement('a');
      link.href = activeUrl;
      link.download = customPdfName || 'Sandeep_S_Chinnagudi_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setNotice('Download started.');
      return;
    }

    setNotice(
      'resume.pdf has not been placed in /public/resume.pdf yet. You can print or save this resume view as a PDF, or attach a local PDF to test downloading.'
    );
  };

  const handleAttachPdf = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setNotice('Please select a valid PDF file.');
      return;
    }
    if (customPdfUrl) {
      URL.revokeObjectURL(customPdfUrl);
    }
    setCustomPdfUrl(URL.createObjectURL(file));
    setCustomPdfName(file.name);
    setNotice(`Attached "${file.name}" for local session download.`);
  };

  return (
    <section
      id="resume"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#0B1020]/35 py-16 sm:py-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-8 xl:px-10">
        <div className="no-print flex flex-col justify-between gap-6 sm:gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="06"
            eyebrow="Resume"
            title="A concise, verified curriculum vitae."
            description="Generated strictly from provided education, skills, and project details—ready to pair with your own resume.pdf file."
          />

          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#7657FF] to-[#5B3FE4] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#00D4FF]/50"
            >
              <Printer className="h-4 w-4 text-[#00D4FF]" />
              Print / Save View
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              onChange={handleAttachPdf}
              className="hidden"
              aria-label="Attach resume PDF file"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/10 bg-[#0B1020] px-4 py-2.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
            >
              <Upload className="h-4 w-4" />
              {customPdfName ? 'Replace PDF' : 'Attach PDF'}
            </button>
          </div>
        </div>

        {/* Graceful status notice */}
        {notice ? (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            role="status"
            className="no-print mt-6 flex items-start gap-3 rounded-xl border border-[#7657FF]/30 bg-[#7657FF]/10 px-4 py-3 text-sm text-[#E4E4E7]"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C4B5FD]" />
            <span>{notice}</span>
          </motion.div>
        ) : (
          pdfAvailable === false &&
          !customPdfUrl && (
            <p className="no-print mt-6 flex items-center gap-2 text-xs text-[#A1A1AA]">
              <FileText className="h-3.5 w-3.5 text-[#00D4FF]" />
              <span>
                No static <span className="font-mono text-white/80">/public/resume.pdf</span> found
                yet — you can print this preview directly or attach a PDF above.
              </span>
            </p>
          )
        )}

        {/* Professional Resume Sheet Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="print-resume glass-panel mx-auto mt-10 max-w-4xl rounded-3xl p-5 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:p-10 lg:p-12"
        >
          {/* Resume Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
            <div className="min-w-0">
              <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {PERSONAL_INFO.fullName}
              </h3>
              <p className="mt-1.5 text-sm text-[#00D4FF]">
                {PERSONAL_INFO.roleTitles.join(' · ')}
              </p>
            </div>
            <div className="min-w-0 space-y-1 text-sm text-[#A1A1AA] sm:text-right">
              <a
                href={getEmailComposeUrl('Portfolio Inquiry')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block break-words [overflow-wrap:anywhere] transition-colors hover:text-[#00D4FF]"
              >
                {SOCIAL_LINKS.email}
              </a>
              <p>
                <a
                  href={SOCIAL_LINKS.phoneHref}
                  className="font-mono tabular-nums transition-colors hover:text-[#00D4FF]"
                >
                  {SOCIAL_LINKS.phone}
                </a>
              </p>
              <p>
                {PERSONAL_INFO.educationShort} ({PERSONAL_INFO.educationDuration})
              </p>
            </div>
          </div>

          {/* Summary */}
          <div className="mt-7">
            <h4 className="font-display text-sm font-semibold tracking-wide text-white">
              Summary
            </h4>
            <p className="mt-2.5 text-sm leading-[1.75] text-[#A1A1AA]">
              {PERSONAL_INFO.introduction}
            </p>
          </div>

          {/* Education */}
          <div className="mt-7 border-t border-white/[0.08] pt-6">
            <h4 className="font-display text-sm font-semibold tracking-wide text-white">
              Education
            </h4>
            {EDUCATION_TIMELINE.map((edu) => (
              <div
                key={edu.id}
                className="mt-3 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
              >
                <div>
                  <p className="text-sm font-semibold text-white">{edu.degree}</p>
                  <p className="mt-0.5 text-xs text-[#A1A1AA]">
                    {edu.scoreLabel}: {edu.scoreValue}
                  </p>
                </div>
                {edu.duration && (
                  <span className="font-mono text-xs tabular-nums text-[#A1A1AA]">
                    {edu.duration}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="mt-7 border-t border-white/[0.08] pt-6">
            <h4 className="font-display text-sm font-semibold tracking-wide text-white">
              Technical Skills & Interests
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SKILL_CATEGORIES.map((category) => (
                <div key={category.id} className="text-sm leading-relaxed">
                  <span className="font-medium text-white/90">{category.title}: </span>
                  <span className="text-[#A1A1AA]">{category.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="mt-7 border-t border-white/[0.08] pt-6">
            <h4 className="font-display text-sm font-semibold tracking-wide text-white">
              Projects
            </h4>
            <div className="mt-4 space-y-5">
              {PROJECTS.map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-white">
                      {project.name}
                      {project.tagline ? ` — ${project.tagline}` : ''}
                    </p>
                    <span className="text-xs text-[#A1A1AA]">{project.category}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.summary}
                    {project.statusNote ? ` ${project.statusNote}` : ''}
                  </p>
                  <p className="mt-1 text-xs text-white/75">
                    {project.technologies.length > 0
                      ? `Tech Stack: ${project.technologies.join(' · ')}`
                      : 'Tech Stack: Pending confirmation'}
                  </p>
                  {project.aiFocus && project.aiFocus.length > 0 && (
                    <p className="mt-0.5 text-xs text-[#00D4FF]/90">
                      AI Focus: {project.aiFocus.join(' · ')}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Interests note */}
          <div className="mt-7 border-t border-white/[0.08] pt-6">
            <h4 className="font-display text-sm font-semibold tracking-wide text-white">
              Areas of Interest
            </h4>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              {PERSONAL_INFO.careerInterests.join(' · ')}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
