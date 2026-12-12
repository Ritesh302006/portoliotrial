import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Linkedin, Send, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { SOCIAL_LINKS } from '../data/portfolioData';
import { validateContactPayload, type ContactPayload } from '../lib/portfolioLogic';
import { EASE_CURVE, SectionHeading, SpotlightCard } from './MotionPrimitives';

export default function ConnectAndContact() {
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
    <section id="contact" className="bg-[#060a16] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Connect With Me"
          title="Let's Collaborate & Build Together"
          description="Open to software engineering internships, AI/ML collaborations, open-source initiatives, and campus developer events."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Dedicated LinkedIn & GitHub Cards */}
          <div className="space-y-5 lg:col-span-5">
            <SpotlightCard className="rounded-2xl border border-white/10 bg-[#090f20] hover:-translate-y-0.5 hover:border-cyan-400/50">
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                      <Linkedin className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">LinkedIn</h3>
                      <p className="text-xs text-slate-400">Professional Network &amp; Updates</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                </div>
                <p className="mt-4 text-sm text-slate-300">
                  Connect with me for software engineering opportunities, AWS Student Builder events, and technical community insights.
                </p>
                <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
                  <span>Follow My Journey on LinkedIn</span>
                </p>
              </a>
            </SpotlightCard>

            <SpotlightCard
              delay={0.08}
              className="rounded-2xl border border-white/10 bg-[#090f20] hover:-translate-y-0.5 hover:border-emerald-400/50"
            >
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                      <Github className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">GitHub</h3>
                      <p className="font-mono text-xs text-slate-400">@Ritesh302006</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300" />
                </div>
                <p className="mt-4 text-sm text-slate-300">
                  Inspect my public repositories, web utilities, computer vision prototypes, and daily coding activity.
                </p>
                <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                  <span>Follow My Journey on GitHub</span>
                </p>
              </a>
            </SpotlightCard>
          </div>

          {/* Right: Contact Form */}
          <SpotlightCard
            delay={0.12}
            className="rounded-2xl border border-white/10 bg-[#090f20] p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-semibold text-white">Send a Message</h3>
            <p className="mt-1 text-xs text-slate-400">
              All fields are validated before submission.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-200">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your full name"
                    aria-invalid={Boolean(fieldErrors.name)}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-200">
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
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-200">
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
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                />
                {fieldErrors.subject && (
                  <p className="mt-1 text-xs text-rose-400">{fieldErrors.subject}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-200">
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
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                />
                {fieldErrors.message && (
                  <p className="mt-1 text-xs text-rose-400">{fieldErrors.message}</p>
                )}
              </div>

              {submitStatus && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: EASE_CURVE }}
                  role="status"
                  className={`flex items-start gap-2.5 rounded-lg border p-3.5 text-xs ${
                    submitStatus.type === 'success'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  {submitStatus.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  )}
                  <span>{submitStatus.message}</span>
                </motion.div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-kinetic inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cyan-500 px-6 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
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
