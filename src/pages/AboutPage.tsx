import { ArrowRight, Clock, MapPin, Phone, Star, ChevronRight } from 'lucide-react';
import {
  CLIENT_REVIEWS,
  COMPANY_INFO,
  HERO_IMAGES,
  PORTFOLIO_PROJECTS,
  type PageId,
} from '../data/bostonPoolsData';
import { PageHero } from '../components/PageHero';
import { SectionDivider } from '../components/SectionDivider';
import { Reveal } from '../components/Reveal';
import { ProjectImage } from '../components/ProjectImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const PRINCIPLES = [
  {
    number: '01',
    title: 'Technical Civil Engineering Know-How',
    body: 'Water-retaining structures fail when rebar, concrete mix, or soil drainage are rushed. We engineer every basin and retaining wall for long-term structural stability.',
  },
  {
    number: '02',
    title: 'Positive-Side Waterproofing Discipline',
    body: 'The same membrane and crystalline sealing standards we apply to swimming pools also protect client basements and subterranean structures from groundwater intrusion.',
  },
  {
    number: '03',
    title: 'Single-Team Plumbing & Finishes',
    body: 'From concealed hydraulic manifolds and sheer-descent blades to stone coping, timber decks, and chemical balancing, one accountable crew oversees the entire build.',
  },
  {
    number: '04',
    title: 'Residential & Apartment Proven',
    body: 'Whether working inside tight apartment courtyards or expansive private estates, we keep sites organized, schedules clear, and communication direct.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const showcaseLeft = PORTFOLIO_PROJECTS[0];
  const showcaseRight = PORTFOLIO_PROJECTS[8];

  return (
    <div className="bg-white">
      <PageHero
        eyebrow="About Boston Pools"
        title="Built on Technical Know-How, Structural Waterproofing & Craft."
        subtitle="Boston Pools is a construction company specializing in custom swimming pools, spas and fountains, deck carpentry, basement waterproofing, plumbing installations, and civil engineering consulting."
        imageSrc={HERO_IMAGES.about.src}
        imageAlt={HERO_IMAGES.about.alt}
        highlights={['Civil Consulting', 'Apartment & Villa Builds', 'Opens 9:00 AM']}
        statValue="5.0★"
        statLabel="Google Client Rating"
      />

      {/* Story & Dual Architectural Photography (#FFFFFF) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-[#E2E8F0] text-xs font-semibold text-[#475569]">
              <span>Who We Are</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#0057B8]" />
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold uppercase tracking-tight text-[#071E3D] leading-[1.02] text-balance">
              Practical Civil Engineering Meets Refined Poolside Craftsmanship.
            </h2>
            <p className="mt-5 text-base text-[#475569] leading-relaxed">
              A great swimming pool or architectural fountain is only as reliable as the unseen
              structural shell, waterproofing membrane, and hydraulic pipework beneath the tiles.
              Boston Pools brings civil engineering rigor together with high-finish masonry,
              timber decking, and reliable filtration supply.
            </p>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Property owners and developers rely on our team for apartment swimming pools,
              custom estate water features, basement tanking, plumbing fixture installations, and
              custom residential building—delivered with responsive communication from initial
              site visit to final handover.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('quote')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0057B8] hover:bg-[#071E3D] rounded-lg transition-colors cursor-pointer"
              >
                <span>Speak With Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#071E3D] bg-[#F3F6FA] hover:bg-[#E2E8F0]/80 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
              >
                <span>View Completed Builds</span>
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative pl-3 pt-3">
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-4 bottom-8 border-2 border-[#071E3D] rounded-xl"
                />
                <div className="relative z-10 bg-white rounded-xl border border-[#E2E8F0] p-2.5 shadow-md">
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#071E3D]">
                    <ProjectImage
                      src={showcaseLeft.image}
                      alt={showcaseLeft.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 text-xs font-semibold text-[#071E3D] px-1">
                    Courtyard Pool &amp; Stepping Pads
                  </p>
                </div>
              </div>

              <div className="relative pl-3 pt-3 mt-6 sm:mt-8">
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-4 bottom-8 border-2 border-[#0057B8] rounded-xl"
                />
                <div className="relative z-10 bg-white rounded-xl border border-[#E2E8F0] p-2.5 shadow-md">
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#071E3D]">
                    <ProjectImage
                      src={showcaseRight.image}
                      alt={showcaseRight.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 text-xs font-semibold text-[#071E3D] px-1">
                    Custom Masonry &amp; Estate Fountain
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <SectionDivider variant="white-to-blue" />

      {/* Operating Principles & Direct Info on Royal Blue (#0057B8) */}
      <section className="bg-[#0057B8] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-white/25 bg-white/10 text-xs font-semibold text-white">
                <span>Why Choose Us</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white leading-none text-balance">
                Four Standards Behind Every Pool, Deck &amp; Civil Structure.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRINCIPLES.map((item, idx) => (
              <Reveal key={item.number} delay={idx * 0.06}>
                <div className="h-full bg-white text-[#0A2240] rounded-2xl p-6 sm:p-7 shadow-md">
                  <span className="font-display text-2xl font-extrabold text-[#0057B8] tabular-nums">
                    {item.number}.
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-extrabold uppercase tracking-tight text-[#071E3D]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Direct Contact & Hours Summary Card */}
          <Reveal delay={0.1}>
            <div className="mt-8 bg-[#071E3D] text-white rounded-2xl border border-white/15 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-slate-300">Phone &amp; WhatsApp</p>
                  <a
                    href={COMPANY_INFO.phoneTel}
                    className="mt-1 inline-block font-display text-2xl font-bold text-white hover:text-[#FACC15] transition-colors tabular-nums"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-slate-300">Operating Hours</p>
                  <p className="mt-1 font-display text-xl font-bold text-white tabular-nums">
                    {COMPANY_INFO.hoursDetail}
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5 tabular-nums">
                    {COMPANY_INFO.statusNote}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-slate-300">Project Coverage</p>
                  <p className="mt-1 text-sm font-medium text-white">
                    {COMPANY_INFO.serviceArea}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <SectionDivider variant="blue-to-white" />

      {/* Client Reviews (#FFFFFF) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-[#E2E8F0] text-xs font-semibold text-[#475569]">
                <span>Google Reviews</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#0057B8]" />
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#071E3D] leading-none text-balance">
                Rated 5.0 by Apartment &amp; Private Home Clients.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CLIENT_REVIEWS.map((review, idx) => (
              <Reveal key={review.id} delay={idx * 0.08}>
                <article className="h-full bg-[#F3F6FA] rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 flex flex-col justify-between">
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
                      <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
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

                  <div className="mt-6 rounded-xl bg-white border border-[#E2E8F0] p-4">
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
        </div>
      </section>
    </div>
  );
}
