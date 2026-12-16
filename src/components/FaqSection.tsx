import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/projects';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-t border-[#1C1C1C]/8 bg-[#FAF8F5] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Heading */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8C6335]">
              Perguntas Frequentes
            </p>
            <h2
              className="mt-3 font-display text-3xl font-medium leading-[1.18] tracking-[-0.015em] text-[#1C1C1C]"
              style={{ textWrap: 'balance' }}
            >
              Dúvidas comuns antes de iniciar seu projeto.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5C5852]">
              Prazos, especificação dos materiais, garantias e regiões atendidas com transparência total desde o primeiro contato.
            </p>
          </div>

          {/* Right Interactive Accordion */}
          <div className="divide-y divide-[#1C1C1C]/12 border-y border-[#1C1C1C]/12 lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#2B4C65]"
                  >
                    <span className="text-base font-medium text-[#1C1C1C]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#1C1C1C]/12 text-[#1C1C1C]"
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="pb-6 pr-10 text-sm leading-[1.7] text-[#5C5852]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
