import { ArrowRight, Check, Phone, ChevronRight } from 'lucide-react';
import {
  COMPANY_INFO,
  HERO_IMAGES,
  SERVICES,
  type PageId,
} from '../data/bostonPoolsData';
import { PageHero } from '../components/PageHero';
import { SectionDivider } from '../components/SectionDivider';
import { Reveal } from '../components/Reveal';
import { ProjectImage } from '../components/ProjectImage';

interface ServicesPageProps {
  onRequestServiceQuote: (serviceTitle: string) => void;
  onNavigate: (page: PageId) => void;
}

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Site & Soil Assessment',
    description:
      'We inspect site access, ground levels, groundwater conditions, and existing utilities before finalizing layout and depth.',
  },
  {
    number: '02',
    title: 'Structural & Hydraulic Design',
    description:
      'Reinforcement specifications, plumbing manifold routing, filtration sizing, and surface finishes are planned together.',
  },
  {
    number: '03',
    title: 'Watertight Construction',
    description:
      'Excavation, steel rebar, concrete placement, positive-side waterproofing, and precision stone or mosaic tiling.',
  },
  {
    number: '04',
    title: 'Commissioning & Water Balance',
    description:
      'Pumps, lights, water features, and sanitation dosing are pressure-tested and handed over ready for use.',
  },
];

export function ServicesPage({ onRequestServiceQuote, onNavigate }: ServicesPageProps) {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Full Service Scope"
        title="Swimming Pools, Spas, Fountains & Civil Engineering Under One Roof."
        subtitle="Eight specialized construction and aquatic capabilities delivered by an experienced technical team—from structural waterproofing to finished pool decks and equipment supply."
        imageSrc={HERO_IMAGES.services.src}
        imageAlt={HERO_IMAGES.services.alt}
        highlights={['Watertight Shells', 'Hydraulic Plumbing', 'Civil Engineering']}
        statValue="8"
        statLabel="Specialized Pool & Civil Disciplines"
      >
        <div className="flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            onClick={() => onNavigate('quote')}
            className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0057B8] hover:bg-[#0B6CE0] rounded-lg transition-all duration-150 hover:-translate-y-0.5 cursor-pointer shadow-lg"
          >
            <span>Request Project Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href={COMPANY_INFO.phoneTel}
            className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#071E3D] bg-white hover:bg-[#F3F6FA] rounded-lg transition-colors tabular-nums shadow-lg"
          >
            <Phone className="w-4 h-4 text-[#0057B8]" />
            <span>{COMPANY_INFO.phoneDisplay}</span>
          </a>
        </div>
      </PageHero>

      {/* Complete Service Catalog (Crisp White with Offset Architectural Photo Frames) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-[#E2E8F0] text-xs font-semibold text-[#475569]">
                <span>Complete Capabilities</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#0057B8]" />
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold uppercase tracking-tight text-[#071E3D] leading-none text-balance">
                Every trade needed for reliable water-retaining and residential builds.
              </h2>
            </div>
          </Reveal>

          {SERVICES.map((service, idx) => {
            const imageFirst = idx % 2 === 0;
            return (
              <Reveal key={service.id} delay={0.04}>
                <article className="bg-[#F3F6FA] rounded-2xl border border-[#E2E8F0] p-5 sm:p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch transition-all duration-200 hover:shadow-md">
                  <div
                    className={`lg:col-span-5 ${
                      imageFirst ? 'lg:order-1' : 'lg:order-2'
                    } min-h-[240px]`}
                  >
                    <div className="relative h-full pl-3 pt-3">
                      <div
                        aria-hidden="true"
                        className="absolute top-0 left-0 right-4 bottom-4 border-2 border-[#071E3D] rounded-xl"
                      />
                      <div className="relative z-10 w-full h-full min-h-[240px] lg:min-h-[300px] overflow-hidden rounded-xl bg-[#071E3D]">
                        <ProjectImage
                          src={service.image}
                          alt={service.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 ${
                      imageFirst ? 'lg:order-2' : 'lg:order-1'
                    } flex flex-col justify-between`}
                  >
                    <div>
                      <p className="font-display text-base font-bold uppercase tracking-wide text-[#0057B8] tabular-nums">
                        {service.number}. Service Discipline
                      </p>
                      <h3 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#071E3D] leading-none">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-base text-[#475569] leading-relaxed">
                        {service.longDesc}
                      </p>

                      <ul className="mt-6 space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm font-medium text-[#0A2240]"
                          >
                            <Check className="w-4 h-4 text-[#0057B8] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onRequestServiceQuote(service.title)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0057B8] hover:bg-[#071E3D] rounded-lg transition-all duration-150 hover:-translate-y-0.5 cursor-pointer"
                      >
                        <span>Request Quote for {service.title}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <SectionDivider variant="white-to-blue" />

      {/* Four-Stage Engineering & Build Process on Royal Blue (#0057B8) */}
      <section className="bg-[#0057B8] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-white/25 bg-white/10 text-xs font-semibold text-white">
                <span>How We Work</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white leading-none text-balance">
                Structured Execution From Excavation to First Swim.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.06}>
                <div className="h-full bg-white text-[#0A2240] rounded-2xl p-6 shadow-md">
                  <p className="font-display text-3xl font-extrabold text-[#0057B8] tabular-nums">
                    {step.number}.
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight text-[#071E3D] leading-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
