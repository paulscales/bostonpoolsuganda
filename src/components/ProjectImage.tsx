import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ProjectImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function ProjectImage({ src, alt, className = '' }: ProjectImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full min-h-[200px] bg-gradient-to-br from-[#072033] to-[#0E3A5C] flex flex-col items-center justify-center p-6 text-center text-white/80">
        <ImageOff className="w-7 h-7 mb-2 text-[#0095F6]" />
        <span className="text-xs font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
