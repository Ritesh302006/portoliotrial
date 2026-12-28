import { useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SOCIAL_LINKS } from '../data/portfolioData';
import { validateContactPayload, type ContactPayload } from '../lib/portfolioLogic';
import { CINEMA_EASE, SectionHeading, SpotlightCard } from './MotionPrimitives';

export default function ConnectAndContact() {
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const [form, setForm] = useState<ContactPayload>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof ContactPayload, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const handleFocusForm = () => {
    nameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 300);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitStatus(null);

    const validation = validateContactPayload(form);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      setSubmitStatus({
        type: 'error',
        message: 'Please fix the highlighted form fields before sending.',
      });
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const json = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        errors?: Partial<Record<keyof ContactPayload, string>>;
      };

      if (!response.ok || !json.ok) {
        if (json.errors) setFieldErrors(json.errors);
        setSubmitStatus({
          type: 'error',
          message: json.error || 'Could not send message. Please verify your inputs.',
        });
        return;
      }

      setSubmitStatus({
        type: 'success',
        message: json.message || 'Your message has been sent successfully!',
      });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setSubmitStatus({
        type: 'error',
        message: 'Network error while sending message. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#11071F] py-20 lg:py-24"
    >
      {/* Calm grounded purple ambient lighting wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_56%_45%_at_50%_100%,rgba(50,19,80,0.48),transparent_72%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            kicker="Connect With Me"
            accentClass="text-[#A855F7]"
            title="Let's Collaborate & Build Together"
            description="Open to software engineering internships, AI/ML collaborations, open-source initiatives, and campus developer events."
          />

          <button
            type="button"
            onClick={handleFocusForm}
            className="btn-kinetic inline-flex min-h-[44px] shrink-0 self-start items-center gap-2 whitespace-nowrap rounded-lg border border-[#A855F7]/60 bg-[#321350] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#A855F7] hover:text-[#06020E] md:self-auto"
          >
            <Mail className="h-4 w-4" />
            <span>Email / Write a Note</span>
          </button>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Dedicated LinkedIn & GitHub Cards */}
          <div className="space-y-5 lg:col-span-5">
            <SpotlightCard className="rounded-2xl border border-[#34204B] bg-[#190C2C] transition-colors hover:border-[#A855F7]">
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#34204B] bg-[#321350] text-[#A855F7]">
                      <Linkedin className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#FFFFFF]">LinkedIn</h3>
                      <p className="text-xs text-[#D4CFD9]">Professional Network &amp; Updates</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[#D4CFD9] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A855F7]" />
                </div>
                <p className="mt-4 text-sm text-[#D4CFD9]">
                  Connect with me for software engineering opportunities, AWS Student Builder events, and technical community insights.
                </p>
                <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A855F7]">
                  <span>Follow My Journey on LinkedIn</span>
                </p>
              </a>
            </SpotlightCard>

            <SpotlightCard
              delay={0.08}
              className="rounded-2xl border border-[#34204B] bg-[#190C2C] transition-colors hover:border-[#A855F7]"
            >
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#34204B] bg-[#321350] text-[#A855F7]">
                      <Github className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#FFFFFF]">GitHub</h3>
                      <p className="font-mono text-xs text-[#D4CFD9]">@Ritesh302006</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[#D4CFD9] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A855F7]" />
                </div>
                <p className="mt-4 text-sm text-[#D4CFD9]">
                  Inspect my public repositories, web utilities, computer vision prototypes, and daily coding activity.
                </p>
                <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A855F7]">
                  <span>Follow My Journey on GitHub</span>
                </p>
              </a>
            </SpotlightCard>
          </div>

          {/* Right: Contact Form */}
          <SpotlightCard
            delay={0.12}
            className="rounded-2xl border border-[#34204B] bg-[#190C2C] p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-semibold text-[#FFFFFF]">Send a Message</h3>
            <p className="mt-1 text-xs text-[#D4CFD9]">
              All fields are validated before submission.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#FFFFFF]">
                    Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your full name"
                    aria-invalid={Boolean(fieldErrors.name)}
                    className={`mt-1.5 w-full rounded-lg border bg-[#06020E] px-3.5 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#D4CFD9]/50 transition-colors focus:border-[#A855F7] focus:outline-none ${
                      fieldErrors.name ? 'border-[#A855F7]' : 'border-[#34204B]'
                    }`}
                  />
                  {fieldErrors.name && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-[#D4CFD9]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#A855F7]" />
                      <span>{fieldErrors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#FFFFFF]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={`mt-1.5 w-full rounded-lg border bg-[#06020E] px-3.5 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#D4CFD9]/50 transition-colors focus:border-[#A855F7] focus:outline-none ${
                      fieldErrors.email ? 'border-[#A855F7]' : 'border-[#34204B]'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-[#D4CFD9]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#A855F7]" />
                      <span>{fieldErrors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-[#FFFFFF]">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                  placeholder="Project inquiry, internship, or collaboration"
                  aria-invalid={Boolean(fieldErrors.subject)}
                  className={`mt-1.5 w-full rounded-lg border bg-[#06020E] px-3.5 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#D4CFD9]/50 transition-colors focus:border-[#A855F7] focus:outline-none ${
                    fieldErrors.subject ? 'border-[#A855F7]' : 'border-[#34204B]'
                  }`}
                />
                {fieldErrors.subject && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-[#D4CFD9]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#A855F7]" />
                    <span>{fieldErrors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#FFFFFF]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Tell me about your idea, role, or technical event..."
                  aria-invalid={Boolean(fieldErrors.message)}
                  className={`mt-1.5 w-full rounded-lg border bg-[#06020E] px-3.5 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#D4CFD9]/50 transition-colors focus:border-[#A855F7] focus:outline-none ${
                    fieldErrors.message ? 'border-[#A855F7]' : 'border-[#34204B]'
                  }`}
                />
                {fieldErrors.message && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-[#D4CFD9]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#A855F7]" />
                    <span>{fieldErrors.message}</span>
                  </p>
                )}
              </div>

              {submitStatus && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.32, ease: CINEMA_EASE }}
                  role="status"
                  className={`flex items-start gap-2.5 rounded-lg border p-3.5 text-xs ${
                    submitStatus.type === 'success'
                      ? 'border-[#A855F7] bg-[#321350]/70 text-[#FFFFFF]'
                      : 'border-[#D4CFD9]/60 bg-[#06020E] text-[#FFFFFF]'
                  }`}
                >
                  {submitStatus.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A855F7]" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D4CFD9]" />
                  )}
                  <span>
                    <strong className="mr-1 font-semibold">
                      {submitStatus.type === 'success' ? 'Sent:' : 'Check input:'}
                    </strong>
                    {submitStatus.message}
                  </span>
                </motion.div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-kinetic inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#A855F7] px-6 py-2.5 text-sm font-semibold text-[#06020E] transition-colors hover:bg-[#D4CFD9] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
