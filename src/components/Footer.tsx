import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
} from '../data/projects';

export function Footer() {
  const quickWhatsAppUrl = buildWhatsAppUrl(
    'Olá, equipe Atelier Forma! Vim pelo site e gostaria de conversar sobre um projeto de móveis planejados em São Paulo.',
  );

  return (
    <>
      <footer className="border-t border-[#1C1C1C]/10 bg-[#F0ECE6] py-16 text-[#1C1C1C]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand & Positioning */}
            <div className="lg:col-span-5">
              <a
                href="#topo"
                className="font-display text-2xl font-medium tracking-tight text-[#1C1C1C]"
              >
                Atelier Forma
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5C5852]">
                Marcenaria sob medida de alto padrão focada em studios, apartamentos compactos e residências recém-entregues em São Paulo.
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs text-[#5C5852]">
                <MapPin className="h-4 w-4 shrink-0 text-[#8C6335]" aria-hidden="true" />
                <span>São Paulo · Capital, ABC Paulista e Alphaville</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-3">
              <p className="text-xs font-semibold text-[#1C1C1C]">Navegação</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#5C5852]">
                <li>
                  <a href="#ambientes" className="transition-colors hover:text-[#1C1C1C]">
                    Ambientes Planejados
                  </a>
                </li>
                <li>
                  <a href="#simulador" className="transition-colors hover:text-[#1C1C1C]">
                    Simulador de Orçamento
                  </a>
                </li>
                <li>
                  <a href="#como-funciona" className="transition-colors hover:text-[#1C1C1C]">
                    Como Funciona
                  </a>
                </li>
                <li>
                  <a href="#projetos-plantas" className="transition-colors hover:text-[#1C1C1C]">
                    Studios na Planta
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition-colors hover:text-[#1C1C1C]">
                    Perguntas Frequentes
                  </a>
                </li>
              </ul>
            </div>

            {/* Direct Contact */}
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold text-[#1C1C1C]">Atendimento Direto</p>
              <ul className="mt-4 space-y-3 text-sm text-[#5C5852]">
                <li>
                  <a
                    href={quickWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#2B4C65]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#8C6335]" aria-hidden="true" />
                    <span className="tabular-nums">{WHATSAPP_DISPLAY} (WhatsApp)</span>
                  </a>
                </li>
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#2B4C65]"
                  >
                    <Instagram className="h-4 w-4 shrink-0 text-[#8C6335]" aria-hidden="true" />
                    <span>{INSTAGRAM_HANDLE}</span>
                  </a>
                </li>
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-[#5C5852]">
                Segunda a Sexta, das 09h às 19h · Sábados com hora marcada para visitas técnicas.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-[#1C1C1C]/10 pt-6 text-xs text-[#5C5852] sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} Atelier Forma Marcenaria Sob Medida. Todos os direitos reservados.
            </p>
            <p>Projetos 3D · Corte CNC · Garantia de 5 Anos</p>
          </div>
        </div>
      </footer>

      {/* Discreet Floating WhatsApp Action Button (respects 15% mobile sticky cap) */}
      <a
        href={quickWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar no WhatsApp com a Atelier Forma"
        className="fixed right-4 bottom-4 z-30 inline-flex h-12 items-center gap-2.5 rounded-full bg-[#2B4C65] px-4 text-sm font-medium text-[#FAF8F5] shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1E374B] sm:right-6 sm:bottom-6 sm:px-5"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </a>
    </>
  );
}
