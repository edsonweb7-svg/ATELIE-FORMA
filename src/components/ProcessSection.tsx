import { PROCESS_STEPS, TECHNICAL_DIFFERENTIALS } from '../data/projects';

export function ProcessSection() {
  return (
    <section
      id="como-funciona"
      className="border-t border-[#1C1C1C]/8 bg-[#F0ECE6]/45 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* 4-Step Process Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8C6335]">
              Transparência Técnica · Como Funciona
            </p>
            <h2
              className="mt-3 font-display text-3xl font-medium leading-[1.18] tracking-[-0.015em] text-[#1C1C1C] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Do estudo da planta à montagem limpa em 4 etapas previsíveis.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#5C5852] lg:col-span-5">
            Cada etapa é documentada com medições precisas, aprovação de materiais e prazos claros em contrato para eliminar imprevistos na sua obra.
          </p>
        </div>

        {/* 4 Editorial Numbered Steps */}
        <ol className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[#1C1C1C]/10 bg-[#1C1C1C]/10 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <li
              key={step.number}
              className="flex flex-col justify-between bg-[#FAF8F5] p-6 sm:p-7"
            >
              <div>
                <span className="font-display text-2xl font-medium text-[#8C6335] tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-medium text-[#1C1C1C]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5852]">
                  {step.description}
                </p>
              </div>
              <p className="mt-6 border-t border-[#1C1C1C]/10 pt-4 text-xs font-medium text-[#2B4C65]">
                {step.deliverable}
              </p>
            </li>
          ))}
        </ol>

        {/* Technical Differentials Block (Claim-to-Proof Adjacency) */}
        <div id="diferenciais" className="mt-20 border-t border-[#1C1C1C]/10 pt-16 lg:mt-24 lg:pt-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-[0.14em] text-[#8C6335]">
                Diferenciais Construtivos
              </p>
              <h2
                className="mt-3 font-display text-2xl font-medium leading-snug text-[#1C1C1C] sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                O que garante móveis bonitos no primeiro dia e firmes por anos.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5C5852]">
                A diferença entre uma marcenaria comum e um projeto durável está nos detalhes que ficam por dentro da estrutura.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-8">
              {TECHNICAL_DIFFERENTIALS.map((item) => (
                <div
                  key={item.title}
                  className="border-t border-[#1C1C1C]/15 pt-5"
                >
                  <p className="text-xs font-medium text-[#8C6335]">
                    {item.specification}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold text-[#1C1C1C]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
