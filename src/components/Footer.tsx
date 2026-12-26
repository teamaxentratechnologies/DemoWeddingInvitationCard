import { MessageCircle, Printer, RotateCcw, Share2 } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { FloralDivider, RoyalMonogramCrest } from './Ornaments';

interface FooterProps {
  onShare: () => void;
  onReplayOpening: () => void;
}

/**
 * Refined royal burgundy footer featuring couple monogram, date,
 * share/print/WhatsApp quick actions, and opening replay control.
 */
export function Footer({ onShare, onReplayOpening }: FooterProps) {
  const quickWhatsAppUrl = `https://wa.me/${weddingConfig.contact.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    `Namaste! Reaching out regarding ${weddingConfig.couple.groomFirst} & ${weddingConfig.couple.brideFirst}'s wedding invitation.`
  )}`;

  return (
    <footer className="relative royal-surface text-[#FBF7F0] border-t border-[#DFC27D]/25 py-16 sm:py-20 px-5 sm:px-8">
      <div className="mx-auto max-w-4xl flex flex-col items-center text-center">
        <RoyalMonogramCrest
          monogram={weddingConfig.couple.monogram}
          tone="light"
          size="md"
        />

        <p className="mt-6 font-script text-5xl sm:text-6xl gold-shimmer-text leading-tight">
          {weddingConfig.couple.groomFirst} &amp; {weddingConfig.couple.brideFirst}
        </p>

        <p className="mt-2 text-xs sm:text-sm uppercase tracking-[0.22em] text-[#F5ECDC]/80 tabular-nums">
          {weddingConfig.date.displayDate} · {weddingConfig.date.city}
        </p>

        <FloralDivider tone="light" className="my-7" />

        {/* Real user action buttons */}
        <div className="no-print flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onShare}
            className="inline-flex items-center gap-2 border border-[#DFC27D]/45 hover:border-[#DFC27D] hover:bg-[#DFC27D]/12 px-4 py-2.5 text-xs uppercase tracking-[0.15em] text-[#F3DFAA] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>Share Invitation</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 border border-[#DFC27D]/45 hover:border-[#DFC27D] hover:bg-[#DFC27D]/12 px-4 py-2.5 text-xs uppercase tracking-[0.15em] text-[#F3DFAA] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Save / Print PDF</span>
          </button>

          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#DFC27D]/45 hover:border-[#DFC27D] hover:bg-[#DFC27D]/12 px-4 py-2.5 text-xs uppercase tracking-[0.15em] text-[#F3DFAA] transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={onReplayOpening}
            className="inline-flex items-center gap-2 border border-[#DFC27D]/45 hover:border-[#DFC27D] hover:bg-[#DFC27D]/12 px-4 py-2.5 text-xs uppercase tracking-[0.15em] text-[#F3DFAA] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay Envelope</span>
          </button>
        </div>

        <p className="mt-10 text-xs text-[#F5ECDC]/60 tracking-wide">
          With love and gratitude · {weddingConfig.couple.groomLast} &amp;{' '}
          {weddingConfig.couple.brideLast} Families · {weddingConfig.couple.hashtag}
        </p>
      </div>
    </footer>
  );
}
