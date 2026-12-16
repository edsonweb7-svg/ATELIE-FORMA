import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/projects';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onSimulateClick: () => void;
  onExploreProjectsClick: () => void;
}

const TRUST_ITEMS = [
  {
    label: 'MDF 15mm e 18mm',
    detail: 'Estrutura robusta com fita de borda PVC de alta resistência',
  },
  {
    label: 'Ferragens com Amortecimento',
    detail: 'Corrediças telescópicas e dobradiças slow-motion de série',
  },
  {
    label: 'Projeto 3D Personalizado',
    detail: 'Visualize cada detalhe do seu apartamento antes da produção',
  },
];

export function Hero({ onSimulateClick, onExploreProjectsClick }: HeroProps) {
  return (
    <section id="topo" className="pt-24 pb-12 sm:pt-28 lg:pt-32 lg:pb-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Asymmetric split hero with equal-height alignment */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial copy column */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:py-3">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] text-[#8C6335]">
                São Paulo <span aria-hidden="true" className="mx-1.5 text-[#B88B58]">·</span> Studios, Nex One &amp; My One
              </p>

              <h1
                className="mt-5 font-display font-bold leading-[1.12] tracking-[-0.025em] text-[#1C1C1C]"
                style={{
                  fontSize: 'clamp(2.1rem, 3.6vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                Móveis planejados sob medida para aproveitar cada milímetro do seu apartamento.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.68] text-[#5C5852]">
                Projetos 3D personalizados, corte industrial de precisão milimétrica e montagem rápida para studios e apartamentos em São Paulo.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onSimulateClick}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-sm bg-[#2B4C65] px-6 py-3.5 text-sm font-semibold text-[#FAF8F5] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#1E374B]"
                >
                  <span>Simular Meu Projeto Agora</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onExploreProjectsClick}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#1C1C1C]/20 bg-transparent px-6 py-3.5 text-sm font-medium text-[#1C1C1C] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#1C1C1C]/45 hover:bg-[#F0ECE6]"
                >
                  <span>Ver Projetos 3D</span>
                  <ArrowDownRight className="h-4 w-4 text-[#8C6335]" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-10 border-t border-[#1C1C1C]/10 pt-5">
              <p className="text-xs leading-relaxed text-[#5C5852]">
                Atendimento especializado para unidades compactas recém-entregues (como linha Nex One e My One) e apartamentos de 1 a 3 dormitórios em toda a capital.
              </p>
            </div>
          </div>

          {/* Highlighted visual area prepared for ./images/planta-3d-studio.jpg */}
          <div className="lg:col-span-7">
            <figure className="relative h-full overflow-hidden rounded-sm border border-[#1C1C1C]/10 bg-[#F0ECE6]">
              <SafeImage
                src={HERO_IMAGE}
                alt="Planta 3D humanizada de um apartamento studio em São Paulo com marcenaria planejada sob medida"
                title="Planta 3D Humanizada · Studio Compacto SP"
                loading="eager"
                className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1C1C1C]/8 bg-[#F0ECE6] px-5 py-3 text-xs text-[#5C5852]">
                <span className="font-semibold text-[#1C1C1C]">
                  Planta 3D Humanizada · Studio Integrado
                </span>
                <span className="tabular-nums whitespace-nowrap">
                  MDF 15mm / 18mm · Corte CNC
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-width 3-column trust strip below hero split */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[#1C1C1C]/10 bg-[#1C1C1C]/10 md:grid-cols-3 lg:mt-14">
          {TRUST_ITEMS.map((item) => (
            <div key={item.label} className="bg-[#FAF8F5] px-6 py-5">
              <p className="font-display text-sm font-semibold text-[#1C1C1C]">
                {item.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5C5852]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
