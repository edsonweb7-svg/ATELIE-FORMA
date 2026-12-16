import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { STUDIO_FLOOR_PLAN_ZONES, type RoomOptionId } from '../data/projects';

interface InvestorSectionProps {
  onSelectStudioPackage: () => void;
}

export function InvestorSection({ onSelectStudioPackage }: InvestorSectionProps) {
  const [activeZoneId, setActiveZoneId] = useState<RoomOptionId>('dormitorio');

  const activeZone =
    STUDIO_FLOOR_PLAN_ZONES.find((zone) => zone.id === activeZoneId) ??
    STUDIO_FLOOR_PLAN_ZONES[0];

  return (
    <section
      id="projetos-plantas"
      className="bg-[#1C1C1C] py-20 text-[#FAF8F5] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Editorial Pitch Column */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D7B385]">
              Investidores &amp; Novos Proprietários · Nex One e My One
            </p>

            <h2
              className="mt-4 font-display text-3xl font-bold leading-[1.16] tracking-[-0.02em] text-[#FAF8F5] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Pacotes completos para apartamentos recém-entregues em São Paulo.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-[1.7] tracking-[0.01em] text-[#D6CFC4]">
              Comprou um studio ou compacto na linha Nex One, My One ou empreendimento similar? Antecipamos o estudo 3D antes da entrega das chaves para mobiliar <strong className="font-semibold text-[#FAF8F5]">Dormitório + Cozinha + Sala + Banheiro</strong> com agilidade, valorizando o imóvel para locação imediata ou moradia.
            </p>

            {/* Full Studio Package Scope Strip */}
            <div className="mt-8 grid grid-cols-2 gap-4 border-y border-[#FAF8F5]/12 py-6 sm:grid-cols-4">
              {STUDIO_FLOOR_PLAN_ZONES.map((zone) => (
                <div key={zone.id}>
                  <p className="font-display text-sm font-semibold text-[#FAF8F5]">
                    {zone.shortLabel}
                  </p>
                  <p className="mt-1 text-xs text-[#B9B0A4] tabular-nums">
                    ~{zone.areaShare}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onSelectStudioPackage}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-sm bg-[#B88B58] px-7 py-3.5 text-sm font-semibold text-[#1C1C1C] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#CCA270]"
              >
                <span>Simular Pacote Completo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="text-xs leading-relaxed text-[#B9B0A4]">
                Dormitório + Cozinha + Sala + Banheiro em um único cronograma
              </span>
            </div>
          </div>

          {/* Interactive Architectural Floor-Plan Diagram */}
          <div className="rounded-sm border border-[#FAF8F5]/14 bg-[#252422] p-6 sm:p-8 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#FAF8F5]/10 pb-4">
              <div>
                <p className="text-xs font-medium text-[#D7B385]">
                  Planta Interativa · Unidade Tipo Studio (28m² a 35m²)
                </p>
                <p className="mt-0.5 text-xs text-[#B9B0A4]">
                  Toque em cada ambiente para explorar o pacote completo
                </p>
              </div>
              <span className="text-xs font-medium text-[#FAF8F5] tabular-nums">
                4 ambientes integrados
              </span>
            </div>

            {/* Clean Architectural SVG Plan */}
            <div className="mt-6">
              <svg
                viewBox="0 0 320 290"
                role="img"
                aria-label="Planta arquitetônica interativa de studio com dormitório, cozinha, sala e banheiro"
                className="mx-auto w-full max-w-md select-none"
              >
                <rect
                  x="14"
                  y="14"
                  width="292"
                  height="262"
                  fill="#1C1C1C"
                  stroke="#FAF8F5"
                  strokeOpacity="0.22"
                  strokeWidth="1.5"
                />
                <line
                  x1="14"
                  y1="6"
                  x2="306"
                  y2="6"
                  stroke="#B88B58"
                  strokeOpacity="0.5"
                  strokeWidth="0.75"
                />
                <text
                  x="160"
                  y="10"
                  textAnchor="middle"
                  fill="#D7B385"
                  fontSize="8"
                  fontFamily="Inter, sans-serif"
                >
                  6,40 m
                </text>

                {STUDIO_FLOOR_PLAN_ZONES.map((zone) => {
                  const isActive = zone.id === activeZoneId;
                  const { x, y, w, h, labelX, labelY } = zone.svgCoords;
                  return (
                    <g
                      key={zone.id}
                      onClick={() => setActiveZoneId(zone.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveZoneId(zone.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-pressed={isActive}
                      aria-label={`Ver escopo de ${zone.label}`}
                      className="cursor-pointer focus:outline-none"
                    >
                      <rect
                        x={x}
                        y={y}
                        width={w}
                        height={h}
                        rx="2"
                        fill={isActive ? '#2B4C65' : '#2E2D2A'}
                        fillOpacity={isActive ? '0.94' : '0.85'}
                        stroke={isActive ? '#D7B385' : '#FAF8F5'}
                        strokeOpacity={isActive ? '1' : '0.18'}
                        strokeWidth={isActive ? '1.75' : '1'}
                        className="transition-colors duration-200"
                      />
                      <text
                        x={labelX}
                        y={labelY - 4}
                        textAnchor="middle"
                        fill="#FAF8F5"
                        fontSize="11"
                        fontWeight="600"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {zone.shortLabel}
                      </text>
                      <text
                        x={labelX}
                        y={labelY + 12}
                        textAnchor="middle"
                        fill={isActive ? '#E8D5BA' : '#B9B0A4'}
                        fontSize="9"
                        fontFamily="Inter, sans-serif"
                      >
                        {zone.areaShare}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Interactive Zone Details */}
            <div className="mt-6 border-t border-[#FAF8F5]/12 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[#FAF8F5]">
                  {activeZone.label}
                </h3>
                <span className="text-xs text-[#D7B385] tabular-nums">
                  Área estimada: {activeZone.areaShare}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#D6CFC4]">
                {activeZone.scope}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#B9B0A4]">
                {activeZone.highlights.map((highlight, idx) => (
                  <span key={highlight} className="inline-flex items-center gap-3">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{highlight}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
