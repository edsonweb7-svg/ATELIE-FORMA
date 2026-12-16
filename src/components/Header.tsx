import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/projects';

const NAV_LINKS = [
  { href: '#ambientes', label: 'Ambientes' },
  { href: '#como-funciona', label: 'Como Funciona' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#simulador', label: 'Simulador' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerWhatsAppUrl = buildWhatsAppUrl(
    'Olá! Gostaria de solicitar um orçamento de móveis planejados sob medida em São Paulo.',
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-[#1C1C1C]/10 bg-[#FAF8F5]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[#FAF8F5]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8 lg:h-[72px]">
        {/* Zone 1: Single typographic brand wordmark */}
        <a
          href="#topo"
          className="font-display text-lg font-bold tracking-tight text-[#1C1C1C] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-80 sm:text-xl"
        >
          Atelier Forma
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-[#5C5852] whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#1C1C1C] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#B88B58] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary WhatsApp CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={headerWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[40px] items-center justify-center gap-2 rounded-sm bg-[#2B4C65] px-5 py-2.5 text-sm font-medium text-[#FAF8F5] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#1E374B] sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Orçamento via WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-[#1C1C1C]/15 text-[#1C1C1C] transition-colors duration-200 hover:bg-[#F0ECE6] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div className="border-t border-[#1C1C1C]/10 bg-[#FAF8F5] px-5 pb-6 pt-4 lg:hidden">
          <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#1C1C1C]/8 text-base font-medium text-[#1C1C1C] transition-colors hover:text-[#2B4C65]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={headerWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-5 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#2B4C65] px-5 py-3 text-sm font-medium text-[#FAF8F5] transition-colors duration-200 hover:bg-[#1E374B]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Orçamento via WhatsApp</span>
          </a>
        </div>
      )}
    </header>
  );
}
