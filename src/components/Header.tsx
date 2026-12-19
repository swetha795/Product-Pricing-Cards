import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onStartTrial: () => void;
}

export function Header({ onStartTrial }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#pricing', label: 'Plans' },
    { href: '#compare', label: 'Compare' },
    { href: '#faq', label: 'FAQ' },
    { href: '#contact', label: 'Contact' },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#503426]/10 bg-[#F5EDE4]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 md:gap-8 lg:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-bold tracking-tight text-[#503426] whitespace-nowrap shrink-0"
        >
          Cadenza
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#382A24]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-[#382A24] transition-colors duration-150 hover:text-[#503426] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#C18A55] after:transition-all after:duration-150 hover:after:w-full whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 shrink-0 sm:gap-3">
          <button
            type="button"
            onClick={onStartTrial}
            className="btn-transition rounded-lg bg-[#503426] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#3c261b] sm:px-4 sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start Free Trial
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#503426]/20 bg-white text-[#503426] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#503426]/10 bg-[#F5EDE4] px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleNavClick}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#382A24] transition-colors hover:bg-[#EFE1D1] hover:text-[#503426]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
