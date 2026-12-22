import { useState } from 'react';
import { motion } from 'framer-motion';
import { collection, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  AlertCircle,
  Check,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { getEmailComposeUrl, SOCIAL_LINKS } from '../data/portfolioData';
import {
  CONTACT_VALIDATION,
  db,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import { SectionHeading } from './SectionHeading';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string>('');

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    const fullName = values.fullName.trim();
    const email = values.email.trim();
    const subject = values.subject.trim();
    const message = values.message.trim();

    if (
      fullName.length < CONTACT_VALIDATION.fullNameMin ||
      fullName.length > CONTACT_VALIDATION.fullNameMax
    ) {
      next.fullName = `Please enter your full name (${CONTACT_VALIDATION.fullNameMin}–${CONTACT_VALIDATION.fullNameMax} characters).`;
    }
    if (
      email.length < CONTACT_VALIDATION.emailMin ||
      email.length > CONTACT_VALIDATION.emailMax ||
      !CONTACT_VALIDATION.emailPattern.test(email)
    ) {
      next.email = 'Please enter a valid email address.';
    }
    if (
      subject.length < CONTACT_VALIDATION.subjectMin ||
      subject.length > CONTACT_VALIDATION.subjectMax
    ) {
      next.subject = `Please add a short subject (${CONTACT_VALIDATION.subjectMin}–${CONTACT_VALIDATION.subjectMax} characters).`;
    }
    if (
      message.length < CONTACT_VALIDATION.messageMin ||
      message.length > CONTACT_VALIDATION.messageMax
    ) {
      next.message = `Please write a message between ${CONTACT_VALIDATION.messageMin} and ${CONTACT_VALIDATION.messageMax} characters.`;
    }
    return next;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setFeedback('Please review the highlighted fields and try again.');
      return;
    }

    setErrors({});
    setStatus('submitting');
    setFeedback('');

    const messageRef = doc(collection(db, 'contactMessages'));
    const path = `contactMessages/${messageRef.id}`;

    try {
      await setDoc(messageRef, {
        fullName: form.fullName.trim().slice(0, CONTACT_VALIDATION.fullNameMax),
        email: form.email.trim().slice(0, CONTACT_VALIDATION.emailMax),
        subject: form.subject.trim().slice(0, CONTACT_VALIDATION.subjectMax),
        message: form.message.trim().slice(0, CONTACT_VALIDATION.messageMax),
        status: 'unread',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setStatus('success');
      setFeedback('Thank you for reaching out. Your message has been sent and saved.');
      setForm(INITIAL_FORM);
    } catch (error) {
      setStatus('error');
      setFeedback(
        'Could not send your message right now. Please try again or use Open in Gmail.'
      );
      try {
        handleFirestoreError(error, OperationType.CREATE, path);
      } catch {
        // Structured error already logged by handleFirestoreError
      }
    }
  };

  const emailComposeHref = getEmailComposeUrl(
    form.subject.trim() || 'Portfolio Inquiry',
    form.message.trim() || form.fullName.trim() || form.email.trim()
      ? `${form.message.trim()}\n\n— ${form.fullName.trim()}${
          form.email.trim() ? ` (${form.email.trim()})` : ''
        }`
      : undefined
  );

  return (
    <section id="contact" className="relative scroll-mt-20 border-t border-white/[0.06] py-16 sm:py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left contact options */}
          <div className="min-w-0 lg:col-span-5">
            <SectionHeading
              index="07"
              eyebrow="Contact"
              title="Let's build something thoughtful together."
              description="Open to discussing internships, collaborative academic projects, Python backend development, and AI / Generative AI ideas."
            />

            <div className="mt-10 space-y-3 border-t border-white/[0.08] pt-8">
              <a
                href={getEmailComposeUrl('Portfolio Inquiry')}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#0B1020]/65 px-4 py-3.5 transition-colors hover:border-[#00D4FF]/40 hover:bg-[#0B1020]/85"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#00D4FF] transition-colors group-hover:border-[#00D4FF]/35">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-[#A1A1AA]">Email</p>
                  <p className="mt-0.5 break-all text-sm font-medium text-white transition-colors group-hover:text-[#00D4FF] sm:break-normal">
                    {SOCIAL_LINKS.email}
                  </p>
                </div>
              </a>

              <a
                href={SOCIAL_LINKS.phoneHref}
                className="group flex items-center justify-between gap-3.5 rounded-xl border border-white/[0.08] bg-[#0B1020]/65 px-4 py-3.5 transition-colors hover:border-[#00D4FF]/40 hover:bg-[#0B1020]/85"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#00D4FF] transition-colors group-hover:border-[#00D4FF]/35">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Mobile</p>
                    <p className="mt-0.5 whitespace-nowrap font-mono text-sm font-medium tabular-nums text-white transition-colors group-hover:text-[#00D4FF]">
                      {SOCIAL_LINKS.phone}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-xs font-medium text-[#00D4FF]">Call</span>
              </a>

              {SOCIAL_LINKS.githubUrl ? (
                <a
                  href={SOCIAL_LINKS.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3.5 rounded-xl border border-white/[0.08] bg-[#0B1020]/65 px-4 py-3.5 transition-colors hover:border-[#00D4FF]/40 hover:bg-[#0B1020]/85"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#A1A1AA] transition-colors group-hover:border-[#00D4FF]/35 group-hover:text-[#00D4FF]">
                      <Github className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium text-white">GitHub</span>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-[#00D4FF] group-hover:underline">
                    Visit Profile
                  </span>
                </a>
              ) : (
                <div className="flex items-center justify-between gap-3.5 rounded-xl border border-white/[0.08] bg-[#0B1020]/65 px-4 py-3.5">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#A1A1AA]">
                      <Github className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium text-white">GitHub</span>
                  </div>
                  <span className="text-xs text-[#A1A1AA]">Link pending</span>
                </div>
              )}

              {SOCIAL_LINKS.linkedinUrl ? (
                <a
                  href={SOCIAL_LINKS.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3.5 rounded-xl border border-white/[0.08] bg-[#0B1020]/65 px-4 py-3.5 transition-colors hover:border-[#00D4FF]/40 hover:bg-[#0B1020]/85"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#A1A1AA] transition-colors group-hover:border-[#00D4FF]/35 group-hover:text-[#00D4FF]">
                      <Linkedin className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium text-white">LinkedIn</span>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-[#00D4FF] group-hover:underline">
                    Visit Profile
                  </span>
                </a>
              ) : (
                <div className="flex items-center justify-between gap-3.5 rounded-xl border border-white/[0.08] bg-[#0B1020]/65 px-4 py-3.5">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#A1A1AA]">
                      <Linkedin className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium text-white">LinkedIn</span>
                  </div>
                  <span className="text-xs text-[#A1A1AA]">Link pending</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              noValidate
              onSubmit={handleSubmit}
              className="glass-panel rounded-3xl p-5 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-white/90"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    maxLength={CONTACT_VALIDATION.fullNameMax}
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    placeholder="Your name"
                    className={`mt-2 min-h-[46px] w-full rounded-xl border bg-[#050816]/75 px-4 text-sm text-white placeholder-[#A1A1AA]/60 transition-colors focus:border-[#00D4FF] focus:outline-none ${
                      errors.fullName ? 'border-rose-400/70' : 'border-white/10'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-white/90"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    maxLength={CONTACT_VALIDATION.emailMax}
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@example.com"
                    className={`mt-2 min-h-[46px] w-full rounded-xl border bg-[#050816]/75 px-4 text-sm text-white placeholder-[#A1A1AA]/60 transition-colors focus:border-[#00D4FF] focus:outline-none ${
                      errors.email ? 'border-rose-400/70' : 'border-white/10'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-white/90"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  maxLength={CONTACT_VALIDATION.subjectMax}
                  value={form.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  placeholder="Internship inquiry, collaboration, or project question"
                  className={`mt-2 min-h-[46px] w-full rounded-xl border bg-[#050816]/75 px-4 text-sm text-white placeholder-[#A1A1AA]/60 transition-colors focus:border-[#00D4FF] focus:outline-none ${
                    errors.subject ? 'border-rose-400/70' : 'border-white/10'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-white/90"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  maxLength={CONTACT_VALIDATION.messageMax}
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Share a little about your opportunity or project idea..."
                  className={`mt-2 w-full resize-y rounded-xl border bg-[#050816]/75 p-4 text-sm leading-relaxed text-white placeholder-[#A1A1AA]/60 transition-colors focus:border-[#00D4FF] focus:outline-none ${
                    errors.message ? 'border-rose-400/70' : 'border-white/10'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Status Messages */}
              {status === 'success' && feedback && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#00D4FF]/40 bg-[#00D4FF]/10 px-4 py-3 text-sm text-white"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === 'error' && feedback && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-100"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                  <span>{feedback}</span>
                </div>
              )}

              <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#7657FF] to-[#5B3FE4] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(118,87,255,0.28)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>

                <a
                  href={emailComposeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/12 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#00D4FF]/50"
                >
                  <Mail className="h-4 w-4 text-[#00D4FF]" />
                  Open in Gmail
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
