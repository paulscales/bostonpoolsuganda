import { useState, useMemo, useRef, type FormEvent } from 'react';
import {
  MessageCircle,
  Copy,
  Check,
  Phone,
  Clock,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import {
  COMPANY_INFO,
  HERO_IMAGES,
  QUOTE_SERVICE_OPTIONS,
} from '../data/bostonPoolsData';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

interface RequestQuotePageProps {
  initialService: string;
}

export function RequestQuotePage({ initialService }: RequestQuotePageProps) {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [service, setService] = useState(
    QUOTE_SERVICE_OPTIONS.includes(initialService)
      ? initialService
      : QUOTE_SERVICE_OPTIONS[0]
  );
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; location?: string }>({});
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const hiddenWhatsappAnchorRef = useRef<HTMLAnchorElement | null>(null);

  const formattedMessage = useMemo(() => {
    const cleanName = name.trim() || '[Your Name]';
    const cleanLocation = location.trim() || '[Location / Area]';
    const cleanService = service || QUOTE_SERVICE_OPTIONS[0];
    const cleanNotes = notes.trim();

    const lines = [
      'Hello Boston Pools,',
      '',
      'I would like to request a quote for the following project:',
      `• Name: ${cleanName}`,
      `• Location / Area: ${cleanLocation}`,
      `• Service Needed: ${cleanService}`,
    ];

    if (cleanNotes) {
      lines.push(`• Project Notes: ${cleanNotes}`);
    } else {
      lines.push('• Project Notes: Please advise on site inspection and estimate.');
    }

    lines.push('', 'Thank you.');
    return lines.join('\n');
  }, [name, location, service, notes]);

  const whatsappUrl = useMemo(() => {
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      formattedMessage
    )}`;
  }, [formattedMessage]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; location?: string } = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!location.trim()) {
      nextErrors.location = 'Please enter your project location or area.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitted(true);
    if (hiddenWhatsappAnchorRef.current) {
      hiddenWhatsappAnchorRef.current.click();
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = formattedMessage;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <div className="bg-[#F3F6FA]">
      <PageHero
        compact
        eyebrow="Request Quote"
        title="Get In Touch With Our Team & Send Straight to WhatsApp."
        subtitle="Fill in four quick details below. Your message formats automatically so our team can respond promptly with next steps or schedule a site assessment."
        imageSrc={HERO_IMAGES.quote.src}
        imageAlt={HERO_IMAGES.quote.alt}
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Template-styled "GET IN TOUCH WITH US" Royal-Blue Header Form Card */}
            <Reveal className="lg:col-span-7 flex">
              <div className="w-full bg-white rounded-2xl border border-[#E2E8F0] shadow-lg overflow-hidden flex flex-col">
                <div className="bg-[#0057B8] px-6 sm:px-8 py-4 flex items-center justify-between gap-4">
                  <h2 className="font-display text-2xl font-extrabold uppercase tracking-wide text-white">
                    Get In Touch With Us
                  </h2>
                  <span className="text-xs font-medium text-white/90 tabular-nums">
                    Direct WhatsApp Quote
                  </span>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-sm text-[#475569]">
                      Complete the four fields below to open a pre-filled WhatsApp message to{' '}
                      <span className="font-semibold text-[#071E3D] tabular-nums">
                        {COMPANY_INFO.phoneDisplay}
                      </span>
                      .
                    </p>

                    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                      {/* Field 1: Your Name */}
                      <div>
                        <label
                          htmlFor="quote-name"
                          className="block text-sm font-semibold text-[#0A2240] mb-1.5"
                        >
                          Your Name
                        </label>
                        <input
                          id="quote-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="e.g. Sarah Namukasa"
                          className={`w-full px-4 py-3 text-sm sm:text-base text-[#0A2240] bg-[#F3F6FA] border rounded-lg transition-colors focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0057B8]/25 focus:border-[#0057B8] ${
                            errors.name ? 'border-red-500' : 'border-[#E2E8F0]'
                          }`}
                        />
                        {errors.name && (
                          <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Field 2: Location / Area */}
                      <div>
                        <label
                          htmlFor="quote-location"
                          className="block text-sm font-semibold text-[#0A2240] mb-1.5"
                        >
                          Location / Area
                        </label>
                        <input
                          id="quote-location"
                          type="text"
                          value={location}
                          onChange={(e) => {
                            setLocation(e.target.value);
                            if (errors.location)
                              setErrors((prev) => ({ ...prev, location: undefined }));
                          }}
                          placeholder="e.g. Kololo, Ntinda, Munyonyo, Entebbe"
                          className={`w-full px-4 py-3 text-sm sm:text-base text-[#0A2240] bg-[#F3F6FA] border rounded-lg transition-colors focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0057B8]/25 focus:border-[#0057B8] ${
                            errors.location ? 'border-red-500' : 'border-[#E2E8F0]'
                          }`}
                        />
                        {errors.location && (
                          <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                            {errors.location}
                          </p>
                        )}
                      </div>

                      {/* Field 3: Desired Service */}
                      <div>
                        <label
                          htmlFor="quote-service"
                          className="block text-sm font-semibold text-[#0A2240] mb-1.5"
                        >
                          Desired Service
                        </label>
                        <select
                          id="quote-service"
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="w-full px-4 py-3 text-sm sm:text-base text-[#0A2240] bg-[#F3F6FA] border border-[#E2E8F0] rounded-lg transition-colors focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0057B8]/25 focus:border-[#0057B8]"
                        >
                          {QUOTE_SERVICE_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Field 4: Notes */}
                      <div>
                        <label
                          htmlFor="quote-notes"
                          className="block text-sm font-semibold text-[#0A2240] mb-1.5"
                        >
                          Notes
                        </label>
                        <textarea
                          id="quote-notes"
                          rows={4}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Approximate pool dimensions, apartment or private residence, deck or waterfall preferences, or preferred start timing..."
                          className="w-full px-4 py-3 text-sm sm:text-base text-[#0A2240] bg-[#F3F6FA] border border-[#E2E8F0] rounded-lg transition-colors focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0057B8]/25 focus:border-[#0057B8] resize-y"
                        />
                      </div>

                      <a
                        ref={hiddenWhatsappAnchorRef}
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sr-only"
                        tabIndex={-1}
                        aria-hidden="true"
                      >
                        Open WhatsApp
                      </a>

                      <div className="pt-2">
                        <button
                          type="submit"
                          className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-base font-semibold text-white bg-[#0057B8] hover:bg-[#071E3D] rounded-lg transition-all duration-150 hover:-translate-y-0.5 cursor-pointer shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0057B8]"
                        >
                          <MessageCircle className="w-5 h-5" />
                          <span>Send Quote via WhatsApp</span>
                        </button>
                      </div>
                    </form>

                    {submitted && (
                      <div className="mt-5 rounded-xl bg-[#F3F6FA] border border-[#0057B8]/35 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-5 h-5 text-[#0057B8] shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-semibold text-[#071E3D]">
                              WhatsApp quote ready
                            </p>
                            <p className="text-xs text-[#475569]">
                              If WhatsApp did not open automatically, use the direct link or copy
                              the message.
                            </p>
                          </div>
                        </div>
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#071E3D] hover:bg-[#0057B8] rounded-lg whitespace-nowrap shrink-0"
                        >
                          <span>Open WhatsApp</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Live WhatsApp Message Preview & Direct Call */}
            <Reveal delay={0.08} className="lg:col-span-5 flex">
              <div className="w-full bg-white rounded-2xl border border-[#E2E8F0] shadow-lg overflow-hidden flex flex-col">
                <div className="bg-[#071E3D] px-6 py-4 flex items-center justify-between gap-4">
                  <h3 className="font-display text-xl font-extrabold uppercase tracking-wide text-white">
                    Live WhatsApp Preview
                  </h3>
                  <span className="text-xs font-medium text-slate-300 tabular-nums">
                    To {COMPANY_INFO.phoneDisplay}
                  </span>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="rounded-xl bg-[#F3F6FA] border border-[#E2E8F0] p-5">
                      <pre className="whitespace-pre-wrap break-words font-sans text-sm text-[#0A2240] leading-relaxed">
                        {formattedMessage}
                      </pre>
                    </div>

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#071E3D] bg-[#F3F6FA] hover:bg-[#E2E8F0]/80 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 text-[#0057B8]" />
                            <span>Message Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 text-[#475569]" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>

                      <a
                        href={COMPANY_INFO.phoneTel}
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#071E3D] hover:bg-[#0057B8] rounded-lg transition-colors tabular-nums"
                      >
                        <Phone className="w-4 h-4 text-[#38BDF8]" />
                        <span>Call {COMPANY_INFO.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#E2E8F0]">
                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-[#0057B8] shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-semibold text-[#071E3D] tabular-nums">
                          {COMPANY_INFO.hoursDetail}
                        </p>
                        <p className="text-xs text-[#64748B] mt-0.5 tabular-nums">
                          {COMPANY_INFO.statusNote} · Quotes accepted 24/7 via WhatsApp
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
