import { useState, useMemo } from 'react';
import { Expand, ArrowRight, ChevronRight } from 'lucide-react';
import {
  HERO_IMAGES,
  PORTFOLIO_PROJECTS,
  type PageId,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/bostonPoolsData';
import { PageHero } from '../components/PageHero';
import { SectionDivider } from '../components/SectionDivider';
import { Reveal } from '../components/Reveal';
import { ProjectImage } from '../components/ProjectImage';

interface PortfolioPageProps {
  onInspectProject: (project: PortfolioProject, filteredList: PortfolioProject[]) => void;
  onNavigate: (page: PageId) => void;
}

const CATEGORIES: PortfolioCategory[] = [
  'All',
  'Swimming Pools',
  'Spas & Fountains',
  'Decks & Waterfalls',
];

export function PortfolioPage({ onInspectProject, onNavigate }: PortfolioPageProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    return {
      All: PORTFOLIO_PROJECTS.length,
      'Swimming Pools': PORTFOLIO_PROJECTS.filter((p) => p.category === 'Swimming Pools').length,
      'Spas & Fountains': PORTFOLIO_PROJECTS.filter((p) => p.category === 'Spas & Fountains')
        .length,
      'Decks & Waterfalls': PORTFOLIO_PROJECTS.filter((p) => p.category === 'Decks & Waterfalls')
        .length,
    };
  }, []);

  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Project Gallery"
        title="Completed Swimming Pools, Spas, Decks & Illuminated Fountains."
        subtitle="Browse real project photography across residential courtyards, apartment complexes, and private estates. Click any project to inspect full details."
        imageSrc={HERO_IMAGES.portfolio.src}
        imageAlt={HERO_IMAGES.portfolio.alt}
        highlights={['Swimming Pools', 'Spas & Fountains', 'Decks & Waterfalls']}
        statValue="10"
        statLabel="Featured Completed Builds"
      />

      {/* White Filter Bar & Gallery Grid */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Category Filter Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#E2E8F0]">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                const count = categoryCounts[category];
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 text-sm font-semibold rounded-lg border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0057B8] ${
                      isActive
                        ? 'bg-[#0057B8] text-white border-[#0057B8] shadow-sm'
                        : 'bg-[#F3F6FA] text-[#334155] border-[#E2E8F0] hover:text-[#071E3D] hover:border-[#0057B8]/40'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`ml-2 text-xs tabular-nums ${
                        isActive ? 'text-[#FACC15]' : 'text-[#64748B]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-sm text-[#64748B] tabular-nums">
              Showing {filteredProjects.length} of {PORTFOLIO_PROJECTS.length} projects
            </p>
          </div>

          {/* Project Cards */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={Math.min(idx * 0.04, 0.24)}>
                <button
                  type="button"
                  onClick={() => onInspectProject(project, filteredProjects)}
                  className="group w-full h-full text-left bg-white rounded-2xl border border-[#E2E8F0] p-4 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0057B8]"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#071E3D]">
                      <ProjectImage
                        src={project.image}
                        alt={project.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#071E3D]/85 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                      >
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="mt-4 px-1">
                      <p className="text-xs font-semibold text-[#0057B8]">
                        {project.category}{' '}
                        <span aria-hidden="true" className="text-[#64748B]">
                          ·
                        </span>{' '}
                        <span className="text-[#64748B]">{project.locationContext}</span>
                      </p>
                      <h2 className="mt-1.5 font-display text-2xl font-extrabold uppercase tracking-tight text-[#071E3D] leading-tight">
                        {project.title}
                      </h2>
                      <p className="mt-2 text-sm text-[#475569] leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 px-1 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
                    <span className="truncate">{project.scope}</span>
                    <span className="font-semibold text-[#0057B8] group-hover:text-[#071E3D] transition-colors shrink-0 ml-2">
                      Inspect
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="white-to-blue" />

      {/* Royal Blue Closing Banner */}
      <section className="bg-[#0057B8] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-white/25 bg-white/10 text-xs font-semibold text-white">
              <span>Custom Site Design</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
            <h3 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white leading-none">
              Want a Similar Pool, Spa, or Fountain Tailored to Your Property?
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('quote')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#071E3D] bg-white hover:bg-[#F3F6FA] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-md"
          >
            <span>Request Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
