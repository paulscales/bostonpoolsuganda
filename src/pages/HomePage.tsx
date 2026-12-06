import { useState, useMemo, useRef, type FormEvent } from 'react';
import {
  ArrowRight,
  Phone,
  Star,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';
import {
  COMPANY_INFO,
  HERO_IMAGES,
  SERVICES,
  PORTFOLIO_PROJECTS,
  CLIENT_REVIEWS,
  QUOTE_SERVICE_OPTIONS,
  type PageId,
  type PortfolioProject,
} from '../data/bostonPoolsData';
import { PageHero } from '../components/PageHero';
import { SectionDivider } from '../components/SectionDivider';
import { Reveal } from '../components/Reveal';
import { ProjectImage } from '../components/ProjectImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onRequestServiceQuote: (serviceTitle: string) => void;
  onInspectProject: (project: PortfolioProject) => void;
}

export function HomePage({
  onNavigate,
  onRequestServiceQuote,
  onInspectProject,
}: HomePageProps) {
  // Quick Floating Quote Form state (mirrors Request Quote WhatsApp flow)
  const [quickName, setQuickName] = useState('');
  const [quickLocation, setQuickLocation] = useState('');
  const [quickService, setQuickService] = useState(QUOTE_SERVICE_OPTIONS[0]);
  const [quickNotes, setQuickNotes] = useState('');
  const [quickError, setQuickError] = useState('');
  const [quickSubmitted, setQuickSubmitted] = useState(false);
  const quickWhatsappRef = useRef<HTMLAnchorElement | null>(null);

  const quickWhatsappUrl = useMemo(() => {
    const lines = [
      'Hello Boston Pools,',
      '',
      'I would like to request a quote for the following project:',
      `• Name: ${quickName.trim() || '[Your Name]'}`,
      `• Location / Area: ${quickLocation.trim() || '[Location / Area]'}`,
      `• Service Needed: ${quickService}`,
      `• Project Notes: ${
        quickNotes.trim() || 'Please advise on site inspection and estimate.'
      }`,
      '',
      'Thank you.',
    ];
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  }, [quickName, quickLocation, quickService, quickNotes]);

  const handleQuickSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!quickName.trim() || !quickLocation.trim()) {
      setQuickError('Please enter both your name and location to send via WhatsApp.');
      return;
    }
    setQuickError('');
    setQuickSubmitted(true);
    if (quickWhatsappRef.current) {
      quickWhatsappRef.current.click();
    }
  };

  const leadServices = SERVICES.slice(0, 2);
  const secondaryServices = SERVICES.slice(2);
  const valuePropPhoto = PORTFOLIO_PROJECTS[0];

  // Staggered 3-column mosaic projects matching the template layout
  const col1Projects = [PORTFOLIO_PROJECTS[3], PORTFOLIO_PROJECTS[5], PORTFOLIO_PROJECTS[7]];
  const col2Projects = [PORTFOLIO_PROJECTS[1], PORTFOLIO_PROJECTS[4]];
  const col3Projects = [PORTFOLIO_PROJECTS[2], PORTFOLIO_PROJECTS[6], PORTFOLIO_PROJECTS[8]];

  return (
    <div className="bg-white">
      {/* 1. Diagonal Dark Navy Hero + Full-Bleed Pool Photo */}
      <PageHero
        eyebrow="Pool & Civil Construction Specialists"
        title="Your Pool & Civil Project, Handled Start to Finish."
        subtitle="Pool construction, spas and fountains, deck carpentry, basement waterproofing, and civil engineering consulting delivered with structural precision."
        imageSrc={HERO_IMAGES.home.src}
        imageAlt={HERO_IMAGES.home.alt}
        highlights={['Pool Construction', 'Spas & Fountains', 'Waterproofing & Civil']}
        statValue="5.0★"
        statLabel="Google Rated · 8 Core Pool & Civil Trades"
        extraBottomPadding
      >
        <div className="flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            onClick={() => onNavigate('quote')}
            className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0057B8] hover:bg-[#0B6CE0] rounded-lg transition-all duration-150 hover:-translate-y-0.5 cursor-pointer shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Request A Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#071E3D] bg-white hover:bg-[#F3F6FA] rounded-lg transition-all duration-150 hover:-translate-y-0.5 cursor-pointer shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>View Our Work</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </PageHero>

      {/* 2. Floating "GET IN TOUCH WITH US" Lead Bar overlapping Hero bottom */}
      <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 sm:-mt-24">
        <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-xl overflow-hidden">
          <div className="bg-[#0057B8] px-5 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-white">
              Get In Touch With Us
            </h2>
            <a
              href={COMPANY_INFO.phoneTel}
              className="text-xs sm:text-sm font-medium text-white/95 hover:text-[#FACC15] transition-colors tabular-nums"
            >
              Direct Line: {COMPANY_INFO.phoneDisplay}
            </a>
          </div>

          <form onSubmit={handleQuickSubmit} noValidate className="p-4 sm:p-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
              <div className="lg:col-span-2">
                <label
                  htmlFor="home-quick-name"
                  className="block text-xs font-semibold text-[#0A2240] mb-1"
                >
                  Your Name
                </label>
                <input
                  id="home-quick-name"
                  type="text"
                  value={quickName}
                  onChange={(e) => {
                    setQuickName(e.target.value);
                    if (quickError) setQuickError('');
                  }}
                  placeholder="Your Name"
                  className="w-full px-3 py-2.5 text-sm text-[#0A2240] bg-[#F3F6FA] border border-[#E2E8F0] rounded-lg focus:outline-none focus:bg-white focus:border-[#0057B8]"
                />
              </div>

              <div className="lg:col-span-2">
                <label
                  htmlFor="home-quick-location"
                  className="block text-xs font-semibold text-[#0A2240] mb-1"
                >
                  Location / Area
                </label>
                <input
                  id="home-quick-location"
                  type="text"
                  value={quickLocation}
                  onChange={(e) => {
                    setQuickLocation(e.target.value);
                    if (quickError) setQuickError('');
                  }}
                  placeholder="Area / Suburb"
                  className="w-full px-3 py-2.5 text-sm text-[#0A2240] bg-[#F3F6FA] border border-[#E2E8F0] rounded-lg focus:outline-none focus:bg-white focus:border-[#0057B8]"
                />
              </div>

              <div className="lg:col-span-3">
                <label
                  htmlFor="home-quick-service"
                  className="block text-xs font-semibold text-[#0A2240] mb-1"
                >
                  Desired Service
                </label>
                <select
                  id="home-quick-service"
                  value={quickService}
                  onChange={(e) => setQuickService(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm text-[#0A2240] bg-[#F3F6FA] border border-[#E2E8F0] rounded-lg focus:outline-none focus:bg-white focus:border-[#0057B8]"
                >
                  {QUOTE_SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-3">
                <label
                  htmlFor="home-quick-notes"
                  className="block text-xs font-semibold text-[#0A2240] mb-1"
                >
                  How Can We Help
                </label>
                <input
                  id="home-quick-notes"
                  type="text"
                  value={quickNotes}
                  onChange={(e) => setQuickNotes(e.target.value)}
                  placeholder="Project notes or dimensions"
                  className="w-full px-3 py-2.5 text-sm text-[#0A2240] bg-[#F3F6FA] border border-[#E2E8F0] rounded-lg focus:outline-none focus:bg-white focus:border-[#0057B8]"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-2">
                <a
                  ref={quickWhatsappRef}
                  href={quickWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sr-only"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  Open WhatsApp
                </a>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0057B8] hover:bg-[#071E3D] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Submit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {quickError && (
              <p role="alert" className="mt-2.5 text-xs font-medium text-red-600">
                {quickError}
              </p>
            )}

            {quickSubmitted && !quickError && (
              <div className="mt-3 pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#0A2240]">
                  <CheckCircle2 className="w-4 h-4 text-[#0057B8]" />
                  WhatsApp inquiry prepared.
                </span>
                <a
                  href={quickWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#0057B8] hover:underline"
                >
                  <span>Open WhatsApp Chat</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* 3. White Value Proposition Split with Architectural Offset Border Frame */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative pl-4 pt-4">
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-6 bottom-6 border-2 border-[#071E3D] rounded-xl"
                />
                <div className="relative z-10 aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#071E3D] shadow-lg">
                  <ProjectImage
                    src={valuePropPhoto.image}
                    alt={valuePropPhoto.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-[#E2E8F0] text-xs font-semibold text-[#475569]">
                <span>Value Proposition</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#0057B8]" />
              </div>

              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold uppercase tracking-tight text-[#071E3D] leading-[1.02] text-balance">
                Boston Pools delivers structural pool, waterproofing &amp; civil systems built beyond surface finishes.
              </h2>

              <p className="mt-5 text-base text-[#475569] leading-relaxed max-w-2xl">
                Lasting swimming pools, spas, and residential structures depend on sound civil
                engineering underneath the tile line. From reinforced concrete shells and
                positive-side basement tanking to hydraulic plumbing and stone decking, our team
                handles every layer in-house.
              </p>

              <div className="mt-7 grid grid-cols-3 gap-4 pt-6 border-t border-[#E2E8F0] max-w-lg">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0057B8] tabular-nums">
                    {COMPANY_INFO.rating}★
                  </p>
                  <p className="text-xs text-[#64748B] mt-0.5 tabular-nums">
                    {COMPANY_INFO.reviewCount} Google Reviews
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#071E3D] tabular-nums">
                    8 Trades
                  </p>
                  <p className="text-xs text-[#64748B] mt-0.5">Pool &amp; Civil Scope</p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#071E3D] tabular-nums">
                    9:00 AM
                  </p>
                  <p className="text-xs text-[#64748B] mt-0.5">Daily Opening</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Angled Silver & Royal-Blue Transition */}
      <SectionDivider variant="white-to-blue" />

      {/* 4. Royal Blue (#0057B8) Services Band ("COMPLETE SOLUTIONS FOR EVERY POOL") */}
      <section className="bg-[#0057B8] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-white/25 bg-white/10 text-xs font-semibold text-white">
                  <span>Our Services</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold uppercase tracking-tight text-white leading-none">
                  Complete Solutions For Every Pool &amp; Property
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#071E3D] bg-white hover:bg-[#F3F6FA] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
              >
                <span>See All Services</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          {/* Top Row: 2 Wide Marquee Photo Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {leadServices.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.06}>
                <button
                  type="button"
                  onClick={() => onRequestServiceQuote(service.title)}
                  className="group relative w-full text-left aspect-[16/10] overflow-hidden rounded-xl border border-white/20 bg-[#071E3D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ProjectImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#071E3D]/95 via-[#071E3D]/45 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white leading-none">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-200 line-clamp-2 max-w-lg">
                      {service.shortDesc}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#FACC15] transition-colors">
                      <span>Request Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          {/* Bottom Row: Remaining 6 Services in 3x2 / 2x3 Grid */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {secondaryServices.map((service, idx) => (
              <Reveal key={service.id} delay={Math.min(idx * 0.04, 0.2)}>
                <button
                  type="button"
                  onClick={() => onRequestServiceQuote(service.title)}
                  className="group relative w-full text-left aspect-[4/3] overflow-hidden rounded-xl border border-white/20 bg-[#071E3D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ProjectImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#071E3D]/95 via-[#071E3D]/45 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-white leading-tight">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-200 line-clamp-2">
                      {service.shortDesc}
                    </p>
                    <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-white group-hover:text-[#FACC15] transition-colors">
                      <span>Request Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Angled Silver & White Transition */}
      <SectionDivider variant="blue-to-white" />

      {/* 5. Crisp White Staggered Photo Mosaic ("COMPLETE PROJECT DELIVERY") */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-[#E2E8F0] text-xs font-semibold text-[#475569]">
                <span>Complete Project Delivery</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#0057B8]" />
              </div>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold uppercase tracking-tight text-[#071E3D] leading-[1.02] text-balance">
                Boston Pools is set up to deliver fully coordinated pool, fountain, and civil construction solutions.
              </h2>
            </div>
          </Reveal>

          {/* 3-Column Multi-Height Photo Mosaic */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {/* Column 1 */}
            <div className="space-y-4 sm:space-y-5">
              {col1Projects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onInspectProject(project)}
                  className={`group relative block w-full overflow-hidden rounded-xl bg-[#071E3D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0057B8] ${
                    idx === 1 ? 'aspect-[4/3]' : 'aspect-[16/10]'
                  }`}
                >
                  <ProjectImage
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#071E3D]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  />
                  <span className="absolute bottom-3 left-3 right-3 text-left text-xs font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 truncate">
                    {project.title}
                  </span>
                </button>
              ))}
            </div>

            {/* Column 2 (Tall Feature + Wide Base) */}
            <div className="space-y-4 sm:space-y-5">
              <button
                type="button"
                onClick={() => onInspectProject(col2Projects[0])}
                className="group relative block w-full aspect-[4/5] overflow-hidden rounded-xl bg-[#071E3D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0057B8]"
              >
                <ProjectImage
                  src={col2Projects[0].image}
                  alt={col2Projects[0].imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#071E3D]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                />
                <span className="absolute bottom-3 left-3 right-3 text-left text-xs font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 truncate">
                  {col2Projects[0].title}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onInspectProject(col2Projects[1])}
                className="group relative block w-full aspect-[4/3] overflow-hidden rounded-xl bg-[#071E3D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0057B8]"
              >
                <ProjectImage
                  src={col2Projects[1].image}
                  alt={col2Projects[1].imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#071E3D]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                />
                <span className="absolute bottom-3 left-3 right-3 text-left text-xs font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 truncate">
                  {col2Projects[1].title}
                </span>
              </button>
            </div>

            {/* Column 3 (Top card features template white inset label + circular blue arrow) */}
            <div className="space-y-4 sm:space-y-5">
              {col3Projects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onInspectProject(project)}
                  className="group relative block w-full aspect-[16/10] overflow-hidden rounded-xl bg-[#071E3D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0057B8]"
                >
                  <ProjectImage
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />

                  {idx === 0 ? (
                    <div className="absolute inset-x-3 bottom-3 bg-white rounded-lg p-3 shadow-lg flex items-center justify-between gap-3 text-left">
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-[#64748B]">
                          {project.category}
                        </p>
                        <p className="font-display text-sm sm:text-base font-extrabold uppercase text-[#071E3D] truncate">
                          {project.title}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="w-8 h-8 rounded-full bg-[#0057B8] group-hover:bg-[#071E3D] text-white flex items-center justify-center shrink-0 transition-colors"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  ) : (
                    <>
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#071E3D]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      />
                      <span className="absolute bottom-3 left-3 right-3 text-left text-xs font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 truncate">
                        {project.title}
                      </span>
                    </>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0057B8] hover:bg-[#071E3D] rounded-lg transition-all duration-150 hover:-translate-y-0.5 cursor-pointer shadow-sm"
            >
              <span>See More Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Royal-Blue Verified Google Reviews & Closing Call Band */}
      <section className="bg-[#0057B8] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-white/25 bg-white/10 text-xs font-semibold text-white">
                  <span>Client Reviews</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white leading-none">
                  5.0 Rating From Verified Property Owners
                </h2>
              </div>

              <div className="bg-white text-[#071E3D] rounded-xl px-5 py-3 inline-flex items-center gap-3 self-start md:self-auto shadow-md">
                <span className="font-display text-3xl font-extrabold tabular-nums">
                  {COMPANY_INFO.rating}
                </span>
                <div>
                  <div className="flex items-center gap-0.5" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-4 h-4 fill-[#FACC15] text-[#FACC15]" />
                    ))}
                  </div>
                  <p className="text-xs font-medium text-[#475569] tabular-nums">
                    Google Summary · {COMPANY_INFO.reviewCount} reviews
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CLIENT_REVIEWS.map((review, idx) => (
              <Reveal key={review.id} delay={idx * 0.08}>
                <article className="h-full bg-white text-[#0A2240] rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-lg">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="font-display text-xl font-extrabold uppercase text-[#071E3D]">
                          {review.author}
                        </h3>
                        <p className="text-xs text-[#64748B] mt-0.5 tabular-nums">
                          {review.reviewerMeta} · {review.dateLabel}
                        </p>
                      </div>
                      <div className="flex items-center gap-0.5 shrink-0" aria-label="5 out of 5 stars">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className="w-4 h-4 fill-[#FACC15] text-[#FACC15]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>

                    <blockquote className="mt-5 font-display text-2xl font-bold text-[#071E3D] leading-snug">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-6 rounded-xl bg-[#F3F6FA] border border-[#E2E8F0] p-4">
                    <p className="text-xs font-semibold text-[#0057B8]">
                      Boston Pools (Owner) ·{' '}
                      <span className="font-normal text-[#64748B]">{review.ownerReplyDate}</span>
                    </p>
                    <p className="mt-1 text-sm text-[#475569]">{review.ownerReply}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-10 bg-[#071E3D] rounded-2xl p-6 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-white/15">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                  Ready to discuss your swimming pool, spa, or civil build?
                </h3>
                <p className="mt-1.5 text-sm text-slate-300 tabular-nums">
                  {COMPANY_INFO.hoursDetail} · Call {COMPANY_INFO.phoneDisplay} or send your
                  project details straight to WhatsApp.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('quote')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#071E3D] bg-white hover:bg-[#F3F6FA] rounded-lg transition-colors cursor-pointer"
                >
                  <span>Request Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={COMPANY_INFO.phoneTel}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0057B8] hover:bg-[#0B6CE0] rounded-lg transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
