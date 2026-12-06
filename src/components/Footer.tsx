import { Phone, Clock, MapPin, Star, MessageCircle } from 'lucide-react';
import { COMPANY_INFO, type PageId } from '../data/bostonPoolsData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'about', label: 'About Us' },
  { id: 'quote', label: 'Request Quote' },
];

export function Footer({ onNavigate }: FooterProps) {
  const quickWhatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Boston Pools, I would like to inquire about a project quote.'
  )}`;

  return (
    <footer className="bg-[#071E3D] text-slate-200 border-t-4 border-[#0057B8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: Brand Summary */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-2xl font-extrabold uppercase tracking-tight text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0057B8] rounded-sm"
            >
              {COMPANY_INFO.name}
            </button>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
              Swimming pool construction, spas and fountains, deck carpentry, basement
              waterproofing, and civil engineering built for lasting durability.
            </p>
            <div className="flex items-center gap-2 text-sm text-white pt-1">
              <div className="flex items-center gap-0.5" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="w-4 h-4 fill-[#FACC15] text-[#FACC15]" />
                ))}
              </div>
              <span className="font-semibold tabular-nums">{COMPANY_INFO.rating}</span>
              <span className="text-slate-400" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-300 tabular-nums">
                {COMPANY_INFO.reviewCount} Google Reviews
              </span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h2 className="font-display text-base font-bold uppercase tracking-wide text-white mb-4">
              Pages
            </h2>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-sm text-slate-300 hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0057B8] rounded-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div>
            <h2 className="font-display text-base font-bold uppercase tracking-wide text-white mb-4">
              Direct Contact
            </h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <a
                  href={COMPANY_INFO.phoneTel}
                  className="inline-flex items-center gap-2.5 text-white hover:text-[#FACC15] transition-colors font-semibold tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={quickWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Hours & Service Area */}
          <div>
            <h2 className="font-display text-base font-bold uppercase tracking-wide text-white mb-4">
              Hours &amp; Service Area
            </h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium tabular-nums">
                    {COMPANY_INFO.hoursDetail}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5 tabular-nums">
                    {COMPANY_INFO.statusNote}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.serviceArea}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p className="tabular-nums">
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>Swimming Pool Construction &amp; Civil Services</p>
        </div>
      </div>
    </footer>
  );
}
