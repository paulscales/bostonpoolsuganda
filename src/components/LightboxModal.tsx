import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import type { PortfolioProject } from '../data/bostonPoolsData';

interface LightboxModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onRequestSimilar: (project: PortfolioProject) => void;
  currentIndex: number;
  totalCount: number;
}

export function LightboxModal({
  project,
  onClose,
  onPrev,
  onNext,
  onRequestSimilar,
  currentIndex,
  totalCount,
}: LightboxModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#071E3D]/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project preview"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-lg bg-white/95 hover:bg-[#F3F6FA] border border-[#E2E8F0] text-[#071E3D] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0057B8]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image frame */}
        <div className="lg:col-span-7 bg-[#071E3D] p-3 sm:p-4 flex items-center justify-center relative min-h-[280px] sm:min-h-[380px] lg:min-h-[520px]">
          <div className="w-full h-full max-h-[58vh] lg:max-h-[75vh] overflow-hidden rounded-xl bg-[#071E3D] flex items-center justify-center">
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full max-h-[58vh] lg:max-h-[75vh] object-contain"
            />
          </div>

          {totalCount > 1 && (
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between pointer-events-none">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous project"
                className="pointer-events-auto w-10 h-10 rounded-lg bg-white/95 hover:bg-white text-[#071E3D] flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next project"
                className="pointer-events-auto w-10 h-10 rounded-lg bg-white/95 hover:bg-white text-[#071E3D] flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Details panel */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0057B8] pr-10">
              <span>{project.category}</span>
              <span aria-hidden="true" className="text-[#64748B]">
                ·
              </span>
              <span className="text-[#64748B] tabular-nums">
                {currentIndex + 1} of {totalCount}
              </span>
            </div>

            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#071E3D] mt-3 leading-none text-balance">
              {project.title}
            </h2>

            <p className="mt-3 text-xs font-medium text-[#64748B]">
              {project.locationContext} · {project.scope}
            </p>

            <p className="mt-5 text-sm sm:text-base text-[#475569] leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-col gap-3">
            <button
              type="button"
              onClick={() => onRequestSimilar(project)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0057B8] hover:bg-[#071E3D] rounded-lg transition-colors cursor-pointer"
            >
              <span>Request Quote for Similar Build</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 px-4 text-sm font-semibold text-[#334155] hover:text-[#071E3D] bg-[#F3F6FA] hover:bg-[#E2E8F0]/70 rounded-lg transition-colors cursor-pointer"
            >
              Back to Gallery
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
