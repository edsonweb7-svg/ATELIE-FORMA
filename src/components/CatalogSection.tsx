import { useState } from 'react';
import { ArrowRight, Maximize2, X } from 'lucide-react';
import {
  CATALOG_PROJECTS,
  ROOM_CATEGORIES,
  type CatalogProject,
  type RoomCategory,
} from '../data/projects';
import { SafeImage } from './SafeImage';

interface CatalogSectionProps {
  onSelectProjectForQuote: (project: CatalogProject) => void;
}

export function CatalogSection({ onSelectProjectForQuote }: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<RoomCategory>('Todos');
  const [inspectProject, setInspectProject] = useState<CatalogProject | null>(null);

  const filteredProjects =
    activeCategory === 'Todos'
      ? CATALOG_PROJECTS
      : CATALOG_PROJECTS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="ambientes"
      className="border-t border-[#1C1C1C]/8 bg-[#F0ECE6]/55 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.12em] text-[#8C6335]">
              Catálogo de Ambientes Planejados
            </p>
            <h2
              className="mt-3 font-display text-3xl font-bold leading-[1.18] tracking-[-0.02em] text-[#1C1C1C] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Projetos de referência dimensionados para a planta real do seu imóvel.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#5C5852]">
            Clique em qualquer ambiente para ampliar a ficha técnica completa (MDF, ferragens e acabamento) e cotar sob medida.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filtrar projetos por ambiente"
          className="no-scrollbar mt-10 flex items-center gap-1.5 overflow-x-auto border-b border-[#1C1C1C]/10 pb-4"
        >
          {ROOM_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] cursor-pointer rounded-sm px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 sm:text-sm ${
                  isActive
                    ? 'bg-[#2B4C65] text-[#FAF8F5]'
                    : 'bg-transparent text-[#5C5852] hover:bg-[#E5DFD6]/70 hover:text-[#1C1C1C]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#1C1C1C]/10 bg-[#FAF8F5] transition-transform duration-200 hover:-translate-y-0.5"
            >
              {/* 4:3 Clickable Image Frame opening Details Modal */}
              <button
                type="button"
                onClick={() => setInspectProject(project)}
                aria-label={`Abrir ficha técnica de ${project.title}`}
                className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#E5DFD6] text-left"
              >
                <SafeImage
                  src={project.image}
                  alt={project.alt}
                  title={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute right-3 bottom-3 inline-flex h-9 items-center gap-1.5 rounded-sm bg-[#1C1C1C]/80 px-3 text-xs font-medium text-[#FAF8F5] backdrop-blur-xs transition-colors duration-200 group-hover:bg-[#2B4C65]">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ficha técnica</span>
                </span>
              </button>

              {/* Card Body — Unboxed Metadata + Clean Spec List */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5852]">
                  <span className="font-medium text-[#8C6335]">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.neighborhood}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.area}</span>
                </div>

                <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug text-[#1C1C1C]">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#5C5852]">
                  {project.summary}
                </p>

                {/* Technical Specs List */}
                <ul className="mt-5 space-y-2 border-t border-[#1C1C1C]/10 pt-4 text-xs leading-relaxed text-[#1C1C1C]">
                  {project.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#B88B58]"
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                {/* Conversion CTA (No tabulated price) */}
                <div className="mt-6 flex items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectProjectForQuote(project)}
                    className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-between rounded-sm border border-[#2B4C65]/25 bg-[#FAF8F5] px-4 py-2.5 text-sm font-medium text-[#2B4C65] transition-colors duration-200 hover:border-[#2B4C65] hover:bg-[#2B4C65] hover:text-[#FAF8F5]"
                  >
                    <span>Quero cotar este modelo</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Technical Specification Modal */}
      {inspectProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1C1C]/70 p-4 backdrop-blur-xs sm:p-6"
          onClick={() => setInspectProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-[#1C1C1C]/15 bg-[#FAF8F5]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#E5DFD6]">
              <SafeImage
                src={inspectProject.image}
                alt={inspectProject.alt}
                title={inspectProject.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setInspectProject(null)}
                aria-label="Fechar detalhes do projeto"
                className="absolute right-4 top-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm bg-[#1C1C1C]/80 text-[#FAF8F5] transition-colors hover:bg-[#1C1C1C]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5852]">
                <span className="font-medium text-[#8C6335]">{inspectProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{inspectProject.neighborhood}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{inspectProject.area}</span>
              </div>

              <h3
                id="modal-project-title"
                className="mt-2 font-display text-2xl font-bold text-[#1C1C1C]"
              >
                {inspectProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#5C5852]">
                {inspectProject.summary}
              </p>

              {/* Structured Technical Specifications Grid */}
              <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#1C1C1C]/10 pt-5 sm:grid-cols-2">
                <div className="rounded-sm bg-[#F0ECE6] p-4">
                  <dt className="text-xs font-semibold text-[#8C6335]">
                    Espessura do MDF
                  </dt>
                  <dd className="mt-1 text-sm text-[#1C1C1C]">
                    {inspectProject.technicalSheet.mdfThickness}
                  </dd>
                </div>
                <div className="rounded-sm bg-[#F0ECE6] p-4">
                  <dt className="text-xs font-semibold text-[#8C6335]">
                    Ferragens e Corrediças
                  </dt>
                  <dd className="mt-1 text-sm text-[#1C1C1C]">
                    {inspectProject.technicalSheet.hardware}
                  </dd>
                </div>
                <div className="rounded-sm bg-[#F0ECE6] p-4">
                  <dt className="text-xs font-semibold text-[#8C6335]">
                    Fita de Borda PVC
                  </dt>
                  <dd className="mt-1 text-sm text-[#1C1C1C]">
                    {inspectProject.technicalSheet.edgeBand}
                  </dd>
                </div>
                <div className="rounded-sm bg-[#F0ECE6] p-4">
                  <dt className="text-xs font-semibold text-[#8C6335]">
                    Acabamento de Referência
                  </dt>
                  <dd className="mt-1 text-sm text-[#1C1C1C]">
                    {inspectProject.technicalSheet.finish}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setInspectProject(null)}
                  className="min-h-[44px] cursor-pointer rounded-sm border border-[#1C1C1C]/20 px-5 py-2.5 text-sm font-medium text-[#1C1C1C] transition-colors hover:bg-[#F0ECE6]"
                >
                  Fechar detalhes
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const selected = inspectProject;
                    setInspectProject(null);
                    onSelectProjectForQuote(selected);
                  }}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#2B4C65] px-6 py-2.5 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#1E374B]"
                >
                  <span>Quero cotar este modelo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
