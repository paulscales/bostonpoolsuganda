interface SectionDividerProps {
  variant: 'white-to-blue' | 'blue-to-white';
}

export function SectionDivider({ variant }: SectionDividerProps) {
  const isWhiteToBlue = variant === 'white-to-blue';

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden leading-none ${
        isWhiteToBlue ? 'bg-white' : 'bg-[#0057B8]'
      }`}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="block w-full h-9 sm:h-12 lg:h-14"
      >
        {/* Metallic silver architectural trim line matching template */}
        <polygon
          points="0,0 720,46 1440,0 1440,14 720,60 0,14"
          fill="#CBD5E1"
        />
        {/* Lower fill transitioning cleanly to the next section */}
        <polygon
          points="0,12 720,58 1440,12 1440,72 0,72"
          fill={isWhiteToBlue ? '#0057B8' : '#FFFFFF'}
        />
      </svg>
    </div>
  );
}
