import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Building2,
  Check,
  Copy,
  Home,
  KeyRound,
  Laptop,
  Layers,
  MessageCircle,
  Tv,
  UtensilsCrossed,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  WHATSAPP_DISPLAY,
  type PropertyTypeId,
  type RoomOptionId,
  type StageOptionId,
} from '../data/projects';

export interface SimulatorPreset {
  id: number;
  propertyType: PropertyTypeId;
  rooms: RoomOptionId[];
  referenceTitle?: string;
  targetStep?: 1 | 2 | 3 | 4;
}

interface QuoteSimulatorProps {
  preset: SimulatorPreset | null;
  onClearPreset: () => void;
}

const PROPERTY_OPTIONS: {
  id: PropertyTypeId;
  label: string;
  sublabel: string;
}[] = [
  {
    id: 'studio',
    label: 'Studio / Compacto (até 35m²)',
    sublabel: 'Ideal para unidades como Nex One, My One e studios integrados',
  },
  {
    id: 'ap-1-2',
    label: 'Apartamento 1 ou 2 Dormitórios',
    sublabel: 'Projetos completos ou ambientes sob medida para o seu layout',
  },
  {
    id: 'ap-3-casa',
    label: 'Apartamento 3+ Dormitórios / Casa',
    sublabel: 'Marcenaria arquitetônica personalizada para residências amplas',
  },
];

const ROOM_OPTIONS: {
  id: RoomOptionId;
  label: string;
  icon: typeof UtensilsCrossed;
}[] = [
  { id: 'dormitorio', label: 'Guarda-Roupa / Closet', icon: BedDouble },
  { id: 'cozinha', label: 'Cozinha / Área Gourmet', icon: UtensilsCrossed },
  { id: 'sala', label: 'Painel de TV / Sala', icon: Tv },
  { id: 'banheiro', label: 'Gabinete de Banheiro', icon: Bath },
  { id: 'home-office', label: 'Home Office / Varanda', icon: Laptop },
];

const STAGE_OPTIONS: {
  id: StageOptionId;
  label: string;
  sublabel: string;
}[] = [
  {
    id: 'chaves',
    label: 'Já estou com as chaves',
    sublabel: 'Podemos agendar a conferência a laser na obra imediatamente',
  },
  {
    id: 'tres-meses',
    label: 'Recebo nos próximos 3 meses',
    sublabel: 'Antecipamos o estudo 3D e reservamos sua janela de produção CNC',
  },
  {
    id: 'planta',
    label: 'Ainda na planta / Em reforma',
    sublabel: 'Planejamento antecipado com compatibilização de pontos e medidas',
  },
];

export function QuoteSimulator({ preset, onClearPreset }: QuoteSimulatorProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [propertyType, setPropertyType] = useState<PropertyTypeId | null>('studio');
  const [selectedRooms, setSelectedRooms] = useState<RoomOptionId[]>([
    'dormitorio',
    'cozinha',
  ]);
  const [stage, setStage] = useState<StageOptionId | null>('chaves');
  const [name, setName] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [referenceTitle, setReferenceTitle] = useState<string | null>(null);
  const [errors, setErrors] = useState<{
    step?: string;
    name?: string;
    neighborhood?: string;
  }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preset) return;
    setPropertyType(preset.propertyType);
    setSelectedRooms(preset.rooms);
    setReferenceTitle(preset.referenceTitle ?? null);
    setStep(preset.targetStep ?? 3);
    setIsSubmitted(false);
    setErrors({});
  }, [preset]);

  const toggleRoom = (roomId: RoomOptionId) => {
    setErrors((prev) => ({ ...prev, step: undefined }));
    setSelectedRooms((prev) =>
      prev.includes(roomId) ? prev.filter((id) => id !== roomId) : [...prev, roomId],
    );
  };

  const selectFullStudioBundle = () => {
    setErrors((prev) => ({ ...prev, step: undefined }));
    setSelectedRooms(['dormitorio', 'cozinha', 'sala', 'banheiro']);
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!propertyType) {
        setErrors({ step: 'Selecione o tipo de imóvel para continuar.' });
        return;
      }
      setErrors({});
      setStep(2);
      return;
    }

    if (step === 2) {
      if (selectedRooms.length === 0) {
        setErrors({ step: 'Selecione ao menos um ambiente desejado.' });
        return;
      }
      setErrors({});
      setStep(3);
      return;
    }

    if (step === 3) {
      if (!stage) {
        setErrors({ step: 'Selecione a situação atual das chaves ou da obra.' });
        return;
      }
      setErrors({});
      setStep(4);
    }
  };

  const getPropertyLabel = () =>
    PROPERTY_OPTIONS.find((item) => item.id === propertyType)?.label ?? 'Não informado';

  const getStageLabel = () =>
    STAGE_OPTIONS.find((item) => item.id === stage)?.label ?? 'Não informado';

  const getRoomsLabels = () =>
    selectedRooms
      .map((id) => ROOM_OPTIONS.find((r) => r.id === id)?.label)
      .filter(Boolean) as string[];

  const isStep4Valid = name.trim().length >= 2 && neighborhood.trim().length >= 2;

  const buildSummaryMessage = () => {
    const lines = [
      'Olá, equipe Atelier Forma! Quero receber um estudo 3D e orçamento de móveis planejados em São Paulo:',
      '',
      `• Nome: ${name.trim()}`,
      `• Bairro / Condomínio (SP): ${neighborhood.trim()}`,
      `• Tipo de imóvel: ${getPropertyLabel()}`,
      `• Ambientes desejados: ${getRoomsLabels().join(', ')}`,
      `• Prazo / Chaves: ${getStageLabel()}`,
    ];

    if (referenceTitle) {
      lines.push(`• Modelo de referência: ${referenceTitle}`);
    }

    lines.push(
      '',
      'Vou anexar a planta baixa (PDF ou imagem) aqui na conversa para agilizar o orçamento!',
    );
    return lines.join('\n');
  };

  const validateStep4 = () => {
    const nextErrors: typeof errors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome para iniciarmos o atendimento.';
    }
    if (neighborhood.trim().length < 2) {
      nextErrors.neighborhood = 'Informe o bairro ou nome do condomínio em São Paulo.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleInvalidClick = (event: React.FormEvent) => {
    event.preventDefault();
    if (validateStep4()) {
      setIsSubmitted(true);
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryMessage());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const liveSummaryMessage = buildSummaryMessage();
  const whatsappUrl = buildWhatsAppUrl(liveSummaryMessage);
  const progressPercent = isSubmitted ? 100 : (step / 4) * 100;

  return (
    <section
      id="simulador"
      className="border-t border-[#1C1C1C]/8 bg-[#FAF8F5] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.12em] text-[#8C6335]">
            Simulador Interativo de Orçamento
          </p>
          <h2
            className="mt-3 font-display text-3xl font-bold leading-[1.18] tracking-[-0.02em] text-[#1C1C1C] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Monte o briefing do seu projeto em 4 etapas rápidas.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C5852] sm:text-base">
            Sem formulários longos: responda em menos de 1 minuto e envie o resumo estruturado direto para o nosso WhatsApp para receber seu estudo 3D.
          </p>
        </div>

        {/* Active Reference Notice */}
        {referenceTitle && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-sm border border-[#B88B58]/35 bg-[#F0ECE6] px-5 py-3.5 text-sm">
            <div className="flex items-center gap-2.5 text-[#1C1C1C]">
              <Layers className="h-4 w-4 shrink-0 text-[#8C6335]" aria-hidden="true" />
              <span>
                Modelo selecionado:{' '}
                <strong className="font-semibold">{referenceTitle}</strong>
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setReferenceTitle(null);
                onClearPreset();
              }}
              className="cursor-pointer text-xs font-medium text-[#5C5852] underline underline-offset-4 hover:text-[#1C1C1C]"
            >
              Remover referência
            </button>
          </div>
        )}

        {/* Main 12-col Asymmetric Layout: Interactive Wizard + Live Briefing Summary */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Wizard Form Card */}
          <div className="rounded-sm border border-[#1C1C1C]/12 bg-[#FAF8F5] p-6 sm:p-8 lg:col-span-8">
            {/* Step Progress Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#1C1C1C]/10 pb-5">
              <div>
                <p className="text-xs font-medium text-[#8C6335] tabular-nums">
                  {isSubmitted ? 'Briefing Pronto' : `Etapa 0${step} de 04`}
                </p>
                <p className="mt-0.5 font-display text-base font-semibold text-[#1C1C1C]">
                  {isSubmitted
                    ? 'Mensagem preparada para o WhatsApp'
                    : step === 1
                      ? 'Tipo de Imóvel'
                      : step === 2
                        ? 'Ambientes Desejados'
                        : step === 3
                          ? 'Prazo / Situação das Chaves'
                          : 'Seus Dados para Receber o Estudo'}
                </p>
              </div>
              <span className="text-xs font-medium text-[#5C5852] tabular-nums">
                {Math.round(progressPercent)}%
              </span>
            </div>

            {/* Linear Progress Bar */}
            <div
              className="mt-4 h-1 w-full overflow-hidden rounded-full bg-[#F0ECE6]"
              role="progressbar"
              aria-valuenow={Math.round(progressPercent)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full origin-left bg-[#2B4C65] transition-transform duration-300 ease-out"
                style={{ transform: `scaleX(${progressPercent / 100})` }}
              />
            </div>

            {/* Step Error Feedback */}
            {errors.step && (
              <div
                role="alert"
                className="mt-5 flex items-center gap-2.5 rounded-sm border border-[#991B1B]/25 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{errors.step}</span>
              </div>
            )}

            {/* STEP 1 */}
            {!isSubmitted && step === 1 && (
              <div className="mt-7 space-y-3">
                {PROPERTY_OPTIONS.map((option) => {
                  const selected = propertyType === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setPropertyType(option.id);
                        setErrors({});
                      }}
                      className={`flex min-h-[72px] w-full cursor-pointer items-center justify-between gap-4 rounded-sm border p-5 text-left transition-colors duration-200 ${
                        selected
                          ? 'border-[#2B4C65] bg-[#2B4C65]/[0.05]'
                          : 'border-[#1C1C1C]/12 bg-[#FAF8F5] hover:border-[#1C1C1C]/30 hover:bg-[#F0ECE6]/60'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm ${
                            selected
                              ? 'bg-[#2B4C65] text-[#FAF8F5]'
                              : 'bg-[#F0ECE6] text-[#5C5852]'
                          }`}
                        >
                          {option.id === 'ap-3-casa' ? (
                            <Home className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <Building2 className="h-4 w-4" aria-hidden="true" />
                          )}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#1C1C1C] sm:text-base">
                            {option.label}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#5C5852]">
                            {option.sublabel}
                          </p>
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? 'border-[#2B4C65] bg-[#2B4C65] text-[#FAF8F5]'
                            : 'border-[#1C1C1C]/25 bg-transparent'
                        }`}
                      >
                        {selected && <Check className="h-3 w-3" strokeWidth={2.5} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* STEP 2 */}
            {!isSubmitted && step === 2 && (
              <div className="mt-7">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-[#5C5852] tabular-nums">
                    {selectedRooms.length}{' '}
                    {selectedRooms.length === 1
                      ? 'ambiente selecionado'
                      : 'ambientes selecionados'}
                  </p>
                  <button
                    type="button"
                    onClick={selectFullStudioBundle}
                    className="cursor-pointer text-xs font-medium text-[#2B4C65] underline underline-offset-4 hover:text-[#1E374B]"
                  >
                    Selecionar pacote completo (4 ambientes)
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {ROOM_OPTIONS.map((room) => {
                    const Icon = room.icon;
                    const selected = selectedRooms.includes(room.id);
                    return (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => toggleRoom(room.id)}
                        aria-pressed={selected}
                        className={`flex min-h-[64px] cursor-pointer items-center justify-between gap-3 rounded-sm border px-4 py-4 text-left transition-colors duration-200 ${
                          selected
                            ? 'border-[#2B4C65] bg-[#2B4C65]/[0.05]'
                            : 'border-[#1C1C1C]/12 bg-[#FAF8F5] hover:border-[#1C1C1C]/30 hover:bg-[#F0ECE6]/60'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-sm ${
                              selected
                                ? 'bg-[#2B4C65] text-[#FAF8F5]'
                                : 'bg-[#F0ECE6] text-[#5C5852]'
                            }`}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="text-sm font-medium text-[#1C1C1C]">
                            {room.label}
                          </span>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border ${
                            selected
                              ? 'border-[#2B4C65] bg-[#2B4C65] text-[#FAF8F5]'
                              : 'border-[#1C1C1C]/25 bg-transparent'
                          }`}
                        >
                          {selected && <Check className="h-3 w-3" strokeWidth={2.5} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {!isSubmitted && step === 3 && (
              <div className="mt-7 space-y-3">
                {STAGE_OPTIONS.map((option) => {
                  const selected = stage === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setStage(option.id);
                        setErrors({});
                      }}
                      className={`flex min-h-[72px] w-full cursor-pointer items-center justify-between gap-4 rounded-sm border p-5 text-left transition-colors duration-200 ${
                        selected
                          ? 'border-[#2B4C65] bg-[#2B4C65]/[0.05]'
                          : 'border-[#1C1C1C]/12 bg-[#FAF8F5] hover:border-[#1C1C1C]/30 hover:bg-[#F0ECE6]/60'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm ${
                            selected
                              ? 'bg-[#2B4C65] text-[#FAF8F5]'
                              : 'bg-[#F0ECE6] text-[#5C5852]'
                          }`}
                        >
                          <KeyRound className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#1C1C1C] sm:text-base">
                            {option.label}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#5C5852]">
                            {option.sublabel}
                          </p>
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? 'border-[#2B4C65] bg-[#2B4C65] text-[#FAF8F5]'
                            : 'border-[#1C1C1C]/25 bg-transparent'
                        }`}
                      >
                        {selected && <Check className="h-3 w-3" strokeWidth={2.5} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* STEP 4 */}
            {!isSubmitted && step === 4 && (
              <form
                id="quote-contact-form"
                onSubmit={handleInvalidClick}
                noValidate
                className="mt-7 space-y-5"
              >
                <div>
                  <label
                    htmlFor="lead-name"
                    className="block text-xs font-semibold text-[#1C1C1C]"
                  >
                    Seu Nome *
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Ex: Marina Oliveira"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    className={`mt-1.5 min-h-[46px] w-full rounded-sm border bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1C1C1C] placeholder:text-[#5C5852]/65 transition-colors focus:border-[#2B4C65] focus:outline-none ${
                      errors.name ? 'border-[#991B1B]' : 'border-[#1C1C1C]/20'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="lead-neighborhood"
                    className="block text-xs font-semibold text-[#1C1C1C]"
                  >
                    Bairro ou Nome do Condomínio em SP *
                  </label>
                  <input
                    id="lead-neighborhood"
                    type="text"
                    required
                    placeholder="Ex: Nex One Pinheiros, My One Vila Mariana ou Moema"
                    value={neighborhood}
                    onChange={(e) => {
                      setNeighborhood(e.target.value);
                      setErrors((prev) => ({ ...prev, neighborhood: undefined }));
                    }}
                    className={`mt-1.5 min-h-[46px] w-full rounded-sm border bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1C1C1C] placeholder:text-[#5C5852]/65 transition-colors focus:border-[#2B4C65] focus:outline-none ${
                      errors.neighborhood ? 'border-[#991B1B]' : 'border-[#1C1C1C]/20'
                    }`}
                  />
                  {errors.neighborhood && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.neighborhood}</span>
                    </p>
                  )}
                </div>

                <div className="rounded-sm bg-[#F0ECE6] px-4 py-3.5 text-xs leading-relaxed text-[#5C5852]">
                  Ao abrir o WhatsApp, você poderá anexar a{' '}
                  <strong className="font-semibold text-[#1C1C1C]">
                    planta baixa (PDF ou imagem)
                  </strong>{' '}
                  diretamente na conversa para receber seu estudo 3D com ainda mais agilidade.
                </div>
              </form>
            )}

            {/* SUBMITTED CONFIRMATION & WHATSAPP FALLBACK */}
            {isSubmitted && (
              <div className="mt-7 space-y-6">
                <div className="rounded-sm border border-[#2B4C65]/25 bg-[#F0ECE6]/65 p-5">
                  <p className="text-xs font-semibold text-[#2B4C65]">
                    Resumo pronto para envio no WhatsApp
                  </p>
                  <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#1C1C1C]">
                    {liveSummaryMessage}
                  </pre>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2.5 rounded-sm bg-[#2B4C65] px-6 py-3.5 text-sm font-semibold text-[#FAF8F5] transition-colors duration-200 hover:bg-[#1E374B]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Abrir no WhatsApp Novamente</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#1C1C1C]/20 px-5 py-3.5 text-sm font-medium text-[#1C1C1C] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#F0ECE6]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#2B4C65]" aria-hidden="true" />
                        <span>Mensagem copiada</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copiar mensagem</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="border-t border-[#1C1C1C]/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#5C5852] underline underline-offset-4 hover:text-[#1C1C1C]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Voltar e alterar respostas</span>
                  </button>
                </div>
              </div>
            )}

            {/* Wizard Navigation Footer */}
            {!isSubmitted && (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#1C1C1C]/10 pt-6">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setErrors({});
                      setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4);
                    }}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border border-[#1C1C1C]/18 px-4 py-2.5 text-sm font-medium text-[#1C1C1C] transition-colors duration-200 hover:bg-[#F0ECE6]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Voltar</span>
                  </button>
                ) : (
                  <span className="text-xs text-[#5C5852]">
                    100% gratuito · Sem compromisso
                  </span>
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-sm bg-[#2B4C65] px-6 py-2.5 text-sm font-semibold text-[#FAF8F5] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#1E374B]"
                  >
                    <span>Próxima etapa</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : isStep4Valid ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsSubmitted(true)}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#2B4C65] px-6 py-2.5 text-sm font-semibold text-[#FAF8F5] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#1E374B]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Enviar para o WhatsApp e Receber Estudo</span>
                  </a>
                ) : (
                  <button
                    type="submit"
                    form="quote-contact-form"
                    className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#2B4C65] px-6 py-2.5 text-sm font-semibold text-[#FAF8F5] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#1E374B]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Enviar para o WhatsApp e Receber Estudo</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Live Architectural Briefing Summary Sidebar */}
          <aside className="rounded-sm bg-[#F0ECE6] p-6 sm:p-8 lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.12em] text-[#8C6335]">
              Resumo em Tempo Real
            </p>
            <h3 className="mt-2 font-display text-lg font-bold text-[#1C1C1C]">
              Seu Briefing de Orçamento
            </h3>

            <dl className="mt-6 space-y-5 border-t border-[#1C1C1C]/10 pt-5 text-sm">
              <div>
                <dt className="text-xs text-[#5C5852]">Tipo de imóvel</dt>
                <dd className="mt-1 font-medium text-[#1C1C1C]">
                  {propertyType ? getPropertyLabel() : 'A definir'}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-[#5C5852]">Ambientes desejados</dt>
                <dd className="mt-1 font-medium text-[#1C1C1C]">
                  {selectedRooms.length > 0
                    ? getRoomsLabels().join(' · ')
                    : 'Nenhum ambiente selecionado'}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-[#5C5852]">Situação das chaves</dt>
                <dd className="mt-1 font-medium text-[#1C1C1C]">
                  {stage ? getStageLabel() : 'A definir'}
                </dd>
              </div>

              {(name.trim() || neighborhood.trim()) && (
                <div>
                  <dt className="text-xs text-[#5C5852]">Contato &amp; Localização</dt>
                  <dd className="mt-1 font-medium text-[#1C1C1C]">
                    {[name.trim(), neighborhood.trim()].filter(Boolean).join(' · ')}
                  </dd>
                </div>
              )}
            </dl>

            <div className="mt-8 border-t border-[#1C1C1C]/10 pt-5">
              <p className="text-xs leading-relaxed text-[#5C5852]">
                Prefere enviar sua planta agora direto pelo celular? Fale com a equipe em São Paulo pelo WhatsApp{' '}
                <a
                  href={buildWhatsAppUrl(
                    'Olá! Gostaria de enviar a planta do meu apartamento em São Paulo para receber um orçamento de móveis planejados.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#2B4C65] underline underline-offset-4 hover:text-[#1E374B] tabular-nums"
                >
                  {WHATSAPP_DISPLAY}
                </a>
                .
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
