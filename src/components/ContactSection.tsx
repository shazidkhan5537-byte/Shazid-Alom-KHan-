import { useState, type FormEvent } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormValues,
} from '../utils/portfolioLogic';
import { FadeInBlock, RevealHeading } from './MotionPrimitives';

interface ContactSectionProps {
  onOpenCv: () => void;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection({ onOpenCv }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);
    if (!validation.valid) {
      setErrors(validation.errors);
      setPreparedMailto(null);
      return;
    }
    setErrors({});
    setPreparedMailto(buildMailtoHref(PROFILE.email, values));
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setPreparedMailto(null);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="mx-auto max-w-6xl px-5 pt-12 pb-10 sm:px-8 sm:pt-16">
      <div className="border-t border-border-subtle pt-12">
        <p className="font-mono text-xs font-medium tracking-wider text-brand-accent-text uppercase">
          05 · Contact &amp; Direct Channels
        </p>
        <RevealHeading
          as="h2"
          text="Ready to Strengthen Your Network & IT Operations."
          className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-text-heading sm:text-4xl"
        />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Direct Channels */}
        <FadeInBlock className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-surface-dark-border bg-surface-dark p-6 text-white sm:p-8">
            <div>
              <h3 className="font-display text-xl font-bold tracking-tight">
                Direct Channels &amp; Profiles
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-dark-muted">
                Connect via LinkedIn, email, or phone for IT Support, Network Engineering roles, or MikroTik infrastructure projects.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-surface-dark-border bg-surface-dark-card p-4 transition-colors hover:border-brand-accent-dark/60 hover:bg-surface-dark-card/90 focus-visible:outline-2 focus-visible:outline-brand-accent-dark"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Linkedin className="h-5 w-5 shrink-0 text-brand-accent-dark" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-text-dark-subtle">LinkedIn Profile</p>
                      <p className="truncate text-sm font-semibold text-white">
                        {PROFILE.linkedinDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-text-dark-subtle" aria-hidden="true" />
                </a>

                <div className="flex items-center justify-between gap-2 rounded-xl border border-surface-dark-border bg-surface-dark-card p-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-3 min-w-0 transition-colors hover:text-brand-accent-dark focus-visible:outline-2 focus-visible:outline-brand-accent-dark"
                  >
                    <Mail className="h-5 w-5 shrink-0 text-brand-accent-dark" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-text-dark-subtle">Email Direct</p>
                      <p className="truncate text-sm font-semibold text-white">
                        {PROFILE.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-surface-dark-border bg-surface-dark px-3 text-xs font-semibold text-text-dark-muted transition-colors hover:bg-brand-primary hover:border-brand-primary hover:text-text-heading cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-accent-dark"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-brand-accent-dark" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-2.5 border-t border-surface-dark-border pt-5 text-xs text-text-dark-muted">
              <a
                href={`tel:${PROFILE.phone}`}
                className="flex items-center gap-2.5 font-mono transition-colors hover:text-brand-accent-dark focus-visible:outline-2 focus-visible:outline-brand-accent-dark"
              >
                <Phone className="h-4 w-4 text-brand-accent-dark" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </a>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-brand-accent-dark" aria-hidden="true" />
                <span>
                  {PROFILE.homeLocation} · Work: Mohakhali C/A, Dhaka
                </span>
              </div>
            </div>
          </div>
        </FadeInBlock>

        {/* Right: Validated Direct Inquiry Form */}
        <FadeInBlock delay={0.08} className="lg:col-span-7">
          <div className="h-full rounded-2xl border border-border-subtle bg-surface-card p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold tracking-tight text-text-heading">
              Send a Direct Inquiry
            </h3>
            <p className="mt-1 text-sm text-text-body">
              Compose your message below to prepare a direct email dispatch to {PROFILE.email}.
            </p>

            {preparedMailto ? (
              <div className="mt-6 rounded-xl border border-brand-primary/40 bg-surface-soft p-6">
                <p className="font-display text-lg font-bold text-text-heading">
                  Inquiry Ready for Dispatch
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-body">
                  Your message from <span className="font-semibold text-text-heading">{values.name}</span> ({values.email}) is formatted and ready to open in your email client.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={preparedMailto}
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-text-heading transition-colors hover:bg-brand-primary-hover whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Open Email Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-xl border border-border-subtle bg-surface-card px-4 py-2.5 text-sm font-semibold text-text-heading transition-colors hover:bg-surface-page cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-brand-primary"
                  >
                    Compose Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-text-heading"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={values.name}
                      onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g. Tariqul Islam"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-1.5 w-full rounded-xl border border-border-subtle bg-surface-page px-3.5 py-2.5 text-sm text-text-heading placeholder:text-text-body/60 focus:border-brand-primary focus:bg-surface-card focus:outline-none"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-text-heading"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="name@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-1.5 w-full rounded-xl border border-border-subtle bg-surface-page px-3.5 py-2.5 text-sm text-text-heading placeholder:text-text-body/60 focus:border-brand-primary focus:bg-surface-card focus:outline-none"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-text-heading"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => setValues((prev) => ({ ...prev, subject: e.target.value }))}
                    placeholder="IT Support Role · MikroTik Network Consultation"
                    aria-invalid={Boolean(errors.subject)}
                    className="mt-1.5 w-full rounded-xl border border-border-subtle bg-surface-page px-3.5 py-2.5 text-sm text-text-heading placeholder:text-text-body/60 focus:border-brand-primary focus:bg-surface-card focus:outline-none"
                  />
                  {errors.subject && (
                    <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-text-heading"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="Share details about the role, network scope, or interview schedule..."
                    aria-invalid={Boolean(errors.message)}
                    className="mt-1.5 w-full rounded-xl border border-border-subtle bg-surface-page px-3.5 py-2.5 text-sm text-text-heading placeholder:text-text-body/60 focus:border-brand-primary focus:bg-surface-card focus:outline-none"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-text-body">
                    Direct dispatch to {PROFILE.email}
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-text-heading transition-all duration-150 hover:bg-brand-primary-hover active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                  >
                    <span>Prepare Dispatch</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </FadeInBlock>
      </div>

      {/* Bottom Footer Bar */}
      <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-6 text-xs text-text-body sm:flex-row sm:items-center">
        <p>© 2026 {PROFILE.name}. All rights reserved.</p>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
          <a href="#overview" className="transition-colors hover:text-brand-accent-text">
            Overview
          </a>
          <a href="#competencies" className="transition-colors hover:text-brand-accent-text">
            Competencies
          </a>
          <a href="#experience" className="transition-colors hover:text-brand-accent-text">
            Experience
          </a>
          <button
            type="button"
            onClick={onOpenCv}
            className="transition-colors hover:text-brand-accent-text cursor-pointer"
          >
            Full CV
          </button>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-brand-accent-text"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 font-semibold text-text-heading transition-colors hover:text-brand-accent-text cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-primary"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </nav>
      </div>
    </footer>
  );
}
