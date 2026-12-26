import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

const NAV_LINKS = [
  { href: '#story', label: 'Story' },
  { href: '#events', label: 'Events' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#venue', label: 'Venue' },
  { href: '#families', label: 'Families' },
] as const;

/**
 * Sticky editorial top bar adhering strictly to the 3-zone contract:
 * [Single wordmark] — [5 single-line links] — [1 primary RSVP button]
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 no-print ${
        scrolled
          ? 'bg-[#FBF7F0]/95 backdrop-blur-md border-b border-[#C49A45]/30 py-3.5 text-[#2A181B] shadow-[0_6px_24px_rgba(42,24,27,0.06)]'
          : 'bg-gradient-to-b from-[#1B050B]/65 to-transparent py-5 text-[#FBF7F0]'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-medium tracking-[0.06em] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A45]"
        >
          {weddingConfig.couple.groomFirst} &amp; {weddingConfig.couple.brideFirst}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary invitation navigation"
          className="hidden md:flex items-center gap-7 text-sm font-sans"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative whitespace-nowrap shrink-0 tracking-[0.08em] uppercase text-[12px] transition-colors py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A45] ${
                scrolled
                  ? 'text-[#3F292D] hover:text-[#5B1426] after:bg-[#5B1426]'
                  : 'text-[#FBF7F0]/90 hover:text-[#DFC27D] after:bg-[#DFC27D]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#rsvp"
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2 text-[12px] font-medium uppercase tracking-[0.16em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A45] ${
              scrolled
                ? 'bg-[#5B1426] text-[#FBF7F0] hover:bg-[#3A0E19]'
                : 'bg-[#DFC27D] text-[#2A181B] hover:bg-[#EBD399]'
            }`}
          >
            RSVP
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className={`md:hidden inline-flex h-10 w-10 items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A45] ${
              scrolled ? 'text-[#2A181B]' : 'text-[#FBF7F0]'
            }`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="md:hidden overflow-hidden bg-[#FBF7F0] text-[#2A181B] border-b border-[#C49A45]/30 shadow-lg"
          >
            <div className="flex flex-col px-6 py-5 gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="py-3 border-b border-[#E8DAC5] font-serif text-xl text-[#2A181B] hover:text-[#5B1426] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#rsvp"
                onClick={handleLinkClick}
                className="mt-4 inline-flex items-center justify-center bg-[#5B1426] text-[#FBF7F0] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] hover:bg-[#3A0E19] transition-colors"
              >
                RSVP Now
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
