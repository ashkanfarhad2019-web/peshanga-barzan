import { ArrowUpLeft, Globe, Users } from 'lucide-react';
import type { StoreActionLink } from '../data/storeConfig';
import { WhatsAppIcon } from './BrandIcons';

interface ActionLinkButtonProps {
  link: StoreActionLink;
}

const TONE_STYLES: Record<
  StoreActionLink['tone'],
  {
    container: string;
    iconBox: string;
    title: string;
    subtitle: string;
    arrow: string;
  }
> = {
  brand: {
    container:
      'bg-[#0B3E9A] hover:bg-[#082E75] text-white border border-[#0B3E9A] shadow-sm shadow-[#0B3E9A]/20',
    iconBox: 'bg-white/15 text-white',
    title: 'text-white',
    subtitle: 'text-white/85',
    arrow: 'text-white/85 group-hover:text-white',
  },
  whatsapp: {
    container:
      'bg-[#128043] hover:bg-[#0E6635] text-white border border-[#128043] shadow-sm shadow-[#128043]/15',
    iconBox: 'bg-white/15 text-white',
    title: 'text-white',
    subtitle: 'text-white/90',
    arrow: 'text-white/85 group-hover:text-white',
  },
  group: {
    container:
      'bg-white hover:bg-[#F5F9F6] text-[#0F172A] border border-slate-200 hover:border-[#128043]/40 shadow-xs',
    iconBox: 'bg-[#EAF6EF] text-[#128043]',
    title: 'text-[#0F172A]',
    subtitle: 'text-slate-600',
    arrow: 'text-slate-400 group-hover:text-[#128043]',
  },
};

function renderActionIcon(id: StoreActionLink['id']) {
  if (id === 'website') {
    return <Globe className="w-5 h-5" aria-hidden="true" />;
  }
  if (id === 'whatsapp') {
    return <WhatsAppIcon className="w-5 h-5" />;
  }
  return <Users className="w-5 h-5" aria-hidden="true" />;
}

export function ActionLinkButton({ link }: ActionLinkButtonProps) {
  const styles = TONE_STYLES[link.tone];

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group w-full min-h-[68px] flex items-center gap-3.5 px-4 py-3 rounded-2xl transition-all duration-150 ease-out active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B3E9A] ${styles.container}`}
    >
      <span
        className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center transition-transform duration-150 ease-out group-hover:scale-105 ${styles.iconBox}`}
      >
        {renderActionIcon(link.id)}
      </span>

      <span className="flex-1 min-w-0 text-right">
        <span className={`block text-[15px] font-semibold leading-snug ${styles.title}`}>
          {link.title}
        </span>
        <span
          dir={link.ltrSubtitle ? 'ltr' : 'rtl'}
          className={`block text-[13px] leading-snug mt-0.5 tabular-nums truncate ${
            link.ltrSubtitle ? 'text-right' : ''
          } ${styles.subtitle}`}
        >
          {link.subtitle}
        </span>
      </span>

      <ArrowUpLeft
        className={`w-5 h-5 shrink-0 transition-transform duration-150 ease-out group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 ${styles.arrow}`}
        aria-hidden="true"
      />
    </a>
  );
}
