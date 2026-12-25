import React, { useRef, useState } from 'react';
import { Copy, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { ORGANIZATION } from '../data/organization';
import { Link } from '../lib/router';
import {
  AnimatedCheckbox,
  ConfettiBurst,
  CopyActionButton,
  ErrorShake,
  SuccessCheck,
  TextStateSwap,
} from './Interactions';
import { WhatsAppIcon } from './SocialIcons';
import { useToast } from './ToastContext';

interface ContactSectionProps {
  defaultProductSlug?: string;
  compactHeader?: boolean;
}

interface FormState {
  name: string;
  email: string;
  company: string;
  product: string;
  enquiry_type: 'support' | 'sales' | 'general' | 'partnership' | 'other';
  subject: string;
  message: string;
}

interface SubmissionReceipt {
  reference: string;
  submittedAt: string;
  enquiry_type: string;
  message: string;
}

function createIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `ls-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function ContactSection({
  defaultProductSlug = '',
  compactHeader = false,
}: ContactSectionProps) {
  const { copyText, showToast } = useToast();
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    product: defaultProductSlug,
    enquiry_type: 'general',
    subject: '',
    message: '',
  });
  const [consentChecked, setConsentChecked] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [shakeCount, setShakeCount] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const idempotencyKeyRef = useRef<string>(createIdempotencyKey());

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (serverError) {
      setServerError(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({});
    setServerError(null);

    const localErrors: Record<string, string> = {};
    if (!form.name.trim()) localErrors.name = 'Please enter your full name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      localErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) localErrors.subject = 'Please enter a subject.';
    if (!form.message.trim()) localErrors.message = 'Please enter details of your enquiry.';
    if (!consentChecked) {
      localErrors.consent =
        'Please confirm your consent so Liberu Group Ltd can process and reply to your enquiry.';
    }

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setShakeCount((c) => c + 1);
      return;
    }

    setSubmitting(true);
    try {
      const csrfToken =
        document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content ?? '';

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'X-Idempotency-Key': idempotencyKeyRef.current,
          ...(csrfToken ? { 'X-CSRF-TOKEN': csrfToken } : {}),
        },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        reference?: string;
        submittedAt?: string;
        enquiry_type?: string;
        message?: string;
        errors?: Record<string, string | string[]>;
      };

      if (!response.ok || !payload.ok) {
        if (payload.errors) {
          const normalizedErrors: Record<string, string> = {};
          for (const [key, val] of Object.entries(payload.errors)) {
            if (Array.isArray(val) && val.length > 0) {
              normalizedErrors[key] = String(val[0]);
            } else if (typeof val === 'string') {
              normalizedErrors[key] = val;
            }
          }
          setFieldErrors(normalizedErrors);
        }
        setServerError(payload.message || 'Unable to submit enquiry. Please check the fields.');
        setShakeCount((c) => c + 1);
        return;
      }

      setReceipt({
        reference: payload.reference || 'LS-SUBMITTED',
        submittedAt: payload.submittedAt || new Date().toISOString(),
        enquiry_type: payload.enquiry_type || form.enquiry_type,
        message: payload.message || 'Your enquiry has been logged with Liberu Software.',
      });
      showToast(`Enquiry logged (${payload.reference})`);
      idempotencyKeyRef.current = createIdempotencyKey();
      setConsentChecked(false);
      setForm({
        name: '',
        email: '',
        company: '',
        product: defaultProductSlug,
        enquiry_type: 'general',
        subject: '',
        message: '',
      });
    } catch {
      setServerError('Network error communicating with the server. Please try again.');
      setShakeCount((c) => c + 1);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#101923]/12 bg-[#F5F4EF] py-20 text-[#101923] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!compactHeader && (
          <div className="mb-12 max-w-3xl">
            <p className="font-mono text-xs font-medium text-[oklch(0.45_0.165_264)]">
              Engineering &amp; Commercial Enquiries
            </p>
            <h2 className="optical-heading mt-3 text-3xl font-bold text-[#101923] sm:text-4xl">
              Speak with the Liberu Software Team
            </h2>
            <p className="prose-measure mt-3 text-base leading-relaxed text-[#283746]">
              Whether you are evaluating an open-source ERP stack, commissioning custom module engineering, or partnering across Liberu Group Ltd, reach our Swindon desk directly.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: High-Clarity Porcelain Form Surface */}
          <div className="lg:col-span-7">
            <div className="rounded-[14px] border border-[#101923]/12 bg-white p-6 sm:p-8">
              {receipt ? (
                <div className="relative space-y-6 py-2">
                  <ConfettiBurst active />
                  <div className="flex items-start gap-4">
                    <SuccessCheck className="mt-0.5 h-7 w-7 shrink-0 text-[oklch(0.45_0.165_264)]" />
                    <div>
                      <h3 className="text-xl font-bold text-[#101923]">Enquiry Received</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#283746]">{receipt.message}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 rounded-[10px] border border-[#101923]/12 bg-[#F5F4EF] p-4 sm:grid-cols-3">
                    <div>
                      <p className="font-mono text-[11px] text-[#283746]/80">Reference</p>
                      <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#101923]">
                        {receipt.reference}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] text-[#283746]/80">Category</p>
                      <p className="mt-1 text-sm font-semibold capitalize text-[#101923]">
                        {receipt.enquiry_type}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] text-[#283746]/80">Logged</p>
                      <p className="mt-1 font-mono text-xs tabular-nums text-[#283746]">
                        {new Date(receipt.submittedAt).toLocaleString('en-GB', {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="hover-btn min-h-[42px] rounded-[10px] bg-[#101923] px-4 py-2 text-sm font-semibold text-[#F5F4EF] hover:bg-[#283746]"
                    >
                      Send Another Enquiry
                    </button>
                    <CopyActionButton
                      onCopy={() => copyText(receipt.reference, 'enquiry reference')}
                      idleLabel="Copy Reference ID"
                      copiedLabel="Reference Copied"
                      icon={<Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                      className="hover-btn inline-flex min-h-[42px] items-center gap-2 rounded-[10px] border border-[#101923]/16 px-4 py-2 text-sm font-medium text-[#101923] hover:border-[#101923]/40"
                    />
                  </div>
                </div>
              ) : (
                <ErrorShake shakeKey={shakeCount}>
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {serverError && (
                      <div
                        role="alert"
                        className="rounded-[10px] border border-rose-500/30 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800"
                      >
                        {serverError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-semibold text-[#101923]"
                        >
                          Full Name <span className="text-[oklch(0.45_0.165_264)]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          maxLength={100}
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Jane Smith"
                          className={`mt-1.5 min-h-[44px] w-full rounded-[10px] border bg-[#F5F4EF]/55 px-3.5 py-2.5 text-sm text-[#101923] placeholder-[#283746]/45 focus:bg-white focus:outline-none ${
                            fieldErrors.name
                              ? 'border-rose-500'
                              : 'border-[#101923]/16 focus:border-[#101923]'
                          }`}
                        />
                        {fieldErrors.name && (
                          <p className="mt-1 text-xs font-medium text-rose-600">{fieldErrors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-[#101923]"
                        >
                          Work Email <span className="text-[oklch(0.45_0.165_264)]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          maxLength={150}
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="jane@organisation.co.uk"
                          className={`mt-1.5 min-h-[44px] w-full rounded-[10px] border bg-[#F5F4EF]/55 px-3.5 py-2.5 text-sm text-[#101923] placeholder-[#283746]/45 focus:bg-white focus:outline-none ${
                            fieldErrors.email
                              ? 'border-rose-500'
                              : 'border-[#101923]/16 focus:border-[#101923]'
                          }`}
                        />
                        {fieldErrors.email && (
                          <p className="mt-1 text-xs font-medium text-rose-600">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-enquiry-type"
                          className="block text-sm font-semibold text-[#101923]"
                        >
                          Enquiry Type <span className="text-[oklch(0.45_0.165_264)]">*</span>
                        </label>
                        <select
                          id="contact-enquiry-type"
                          name="enquiry_type"
                          value={form.enquiry_type}
                          onChange={handleChange}
                          className="mt-1.5 min-h-[44px] w-full rounded-[10px] border border-[#101923]/16 bg-[#F5F4EF]/55 px-3.5 py-2.5 text-sm text-[#101923] focus:border-[#101923] focus:bg-white focus:outline-none"
                        >
                          <option value="general">General Ecosystem Enquiry</option>
                          <option value="support">Technical &amp; Implementation Support</option>
                          <option value="sales">Commercial Deployment &amp; Managed Hosting</option>
                          <option value="partnership">Partnership &amp; Sponsorship</option>
                          <option value="other">Other / Data Privacy Request</option>
                        </select>
                        {fieldErrors.enquiry_type && (
                          <p className="mt-1 text-xs font-medium text-rose-600">
                            {fieldErrors.enquiry_type}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-product"
                          className="block text-sm font-semibold text-[#101923]"
                        >
                          Related Product (Optional)
                        </label>
                        <select
                          id="contact-product"
                          name="product"
                          value={form.product}
                          onChange={handleChange}
                          className="mt-1.5 min-h-[44px] w-full rounded-[10px] border border-[#101923]/16 bg-[#F5F4EF]/55 px-3.5 py-2.5 text-sm text-[#101923] focus:border-[#101923] focus:bg-white focus:outline-none"
                        >
                          <option value="">All Products / Ecosystem</option>
                          {PRODUCTS.map((item) => (
                            <option key={item.routeSlug} value={item.routeSlug}>
                              {item.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-company"
                          className="block text-sm font-semibold text-[#101923]"
                        >
                          Organisation (Optional)
                        </label>
                        <input
                          id="contact-company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          maxLength={120}
                          value={form.company}
                          onChange={handleChange}
                          placeholder="Company or team name"
                          className="mt-1.5 min-h-[44px] w-full rounded-[10px] border border-[#101923]/16 bg-[#F5F4EF]/55 px-3.5 py-2.5 text-sm text-[#101923] placeholder-[#283746]/45 focus:border-[#101923] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block text-sm font-semibold text-[#101923]"
                        >
                          Subject <span className="text-[oklch(0.45_0.165_264)]">*</span>
                        </label>
                        <input
                          id="contact-subject"
                          name="subject"
                          type="text"
                          maxLength={200}
                          required
                          value={form.subject}
                          onChange={handleChange}
                          placeholder="Deployment stack, custom module, support..."
                          className={`mt-1.5 min-h-[44px] w-full rounded-[10px] border bg-[#F5F4EF]/55 px-3.5 py-2.5 text-sm text-[#101923] placeholder-[#283746]/45 focus:bg-white focus:outline-none ${
                            fieldErrors.subject
                              ? 'border-rose-500'
                              : 'border-[#101923]/16 focus:border-[#101923]'
                          }`}
                        />
                        {fieldErrors.subject && (
                          <p className="mt-1 text-xs font-medium text-rose-600">
                            {fieldErrors.subject}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-[#101923]"
                      >
                        Message <span className="text-[oklch(0.45_0.165_264)]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        maxLength={5000}
                        required
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Describe your target software product, preferred technology stack (e.g., Laravel Filament, Headless API, Next.js, Go, Rust), and project goals..."
                        className={`mt-1.5 w-full rounded-[10px] border bg-[#F5F4EF]/55 px-3.5 py-2.5 text-sm text-[#101923] placeholder-[#283746]/45 focus:bg-white focus:outline-none ${
                          fieldErrors.message
                            ? 'border-rose-500'
                            : 'border-[#101923]/16 focus:border-[#101923]'
                        }`}
                      />
                      {fieldErrors.message && (
                        <p className="mt-1 text-xs font-medium text-rose-600">
                          {fieldErrors.message}
                        </p>
                      )}
                    </div>

                    {/* Explicit Data Minimisation & UK GDPR Consent Validation */}
                    <div className="rounded-[10px] border border-[#101923]/10 bg-[#F5F4EF]/75 p-4">
                      <AnimatedCheckbox
                        id="contact-consent"
                        checked={consentChecked}
                        onChange={(checked) => {
                          setConsentChecked(checked);
                          if (checked && fieldErrors.consent) {
                            setFieldErrors((prev) => {
                              const next = { ...prev };
                              delete next.consent;
                              return next;
                            });
                          }
                        }}
                        surface="light"
                        error={fieldErrors.consent}
                        label={
                          <>
                            I consent to {ORGANIZATION.legalEntity} storing this enquiry solely to respond to my request, in accordance with the{' '}
                            <Link
                              to="/privacy-policy"
                              className="underline decoration-[#101923]/40 hover:text-[oklch(0.45_0.165_264)]"
                            >
                              Privacy Policy
                            </Link>
                            .
                          </>
                        }
                        description="Data minimisation: only fields you enter above are submitted. Request erasure anytime via support@liberu.co.uk."
                      />
                    </div>

                    <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                      <p className="font-mono text-[11px] text-[#283746]/75">
                        Server-validated · Protected with idempotency key
                      </p>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="hover-btn group inline-flex min-h-[44px] items-center gap-2.5 rounded-[10px] bg-[#101923] px-6 py-2.5 text-sm font-semibold text-[#F5F4EF] hover:bg-[#283746] disabled:opacity-60"
                      >
                        <Send
                          className="h-4 w-4 text-[#91A8FF] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                        <TextStateSwap
                          stateKey={submitting ? 'submitting' : 'idle'}
                          text={submitting ? 'Logging Enquiry…' : 'Submit Enquiry'}
                        />
                      </button>
                    </div>
                  </form>
                </ErrorShake>
              )}
            </div>
          </div>

          {/* Right: Midnight Ink Direct Channels Panel */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-[14px] border border-[#101923] bg-[#101923] p-6 text-[#F5F4EF] sm:p-7">
              <p className="font-mono text-xs text-[#91A8FF]">Direct Channels</p>
              <h3 className="mt-1.5 text-lg font-bold text-white">{ORGANIZATION.legalEntity}</h3>
              <p className="mt-0.5 text-xs text-[#AAB5C2]">{ORGANIZATION.registration}</p>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#91A8FF]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[#AAB5C2]">Technical Support</p>
                    <div className="mt-0.5 flex items-center gap-2">
                      <a
                        href={`mailto:${ORGANIZATION.supportEmail}`}
                        className="font-medium text-white hover:text-[#91A8FF]"
                      >
                        {ORGANIZATION.supportEmail}
                      </a>
                      <button
                        type="button"
                        onClick={() => copyText(ORGANIZATION.supportEmail, 'support email')}
                        aria-label="Copy support email"
                        className="hit-slop text-[#AAB5C2] hover:text-white"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#91A8FF]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[#AAB5C2]">
                      Commercial &amp; Custom Integrations
                    </p>
                    <div className="mt-0.5 flex items-center gap-2">
                      <a
                        href={`mailto:${ORGANIZATION.salesEmail}`}
                        className="font-medium text-white hover:text-[#91A8FF]"
                      >
                        {ORGANIZATION.salesEmail}
                      </a>
                      <button
                        type="button"
                        onClick={() => copyText(ORGANIZATION.salesEmail, 'sales email')}
                        aria-label="Copy sales email"
                        className="hit-slop text-[#AAB5C2] hover:text-white"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#91A8FF]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[11px] text-[#AAB5C2]">Telephone (UK)</p>
                    <a
                      href={`tel:${ORGANIZATION.rawPhone}`}
                      className="mt-0.5 inline-block font-mono font-medium tabular-nums text-white hover:text-[#91A8FF]"
                    >
                      {ORGANIZATION.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#91A8FF]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[11px] text-[#AAB5C2]">Swindon Headquarters</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#F5F4EF]/85">
                      {ORGANIZATION.headquarters}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 border-t border-[rgba(170,181,194,0.18)] pt-5">
                <a
                  href={ORGANIZATION.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Message Liberu Software via WhatsApp (${ORGANIZATION.whatsappDisplay})`}
                  className="hover-btn group inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-[10px] bg-[#F5F4EF] px-4 py-2.5 text-sm font-semibold text-[#101923] hover:bg-[#91A8FF]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:scale-110" />
                  <span className="font-mono text-xs sm:text-sm tabular-nums">
                    WhatsApp ({ORGANIZATION.whatsappDisplay})
                  </span>
                  <ExternalLink
                    className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="hover-lift rounded-[14px] border border-[#101923]/12 bg-white p-6 hover:border-[#101923]/28">
              <h3 className="text-sm font-bold text-[#101923]">Public Issue Tracking on GitHub</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#283746]">
                Bug reports, pull requests, and Wayfinder setup checklists are maintained transparently inside each repository under our GitHub organisation.
              </p>
              <a
                href={ORGANIZATION.githubOrgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="learn-more-link group mt-4 text-sm font-semibold text-[oklch(0.45_0.165_264)]"
              >
                <span>Open github.com/liberusoftware</span>
                <ExternalLink
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
