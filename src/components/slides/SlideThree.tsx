import { ArrowDown, ArrowRight, Compass, Wrench } from 'lucide-react';
import { SlideCanvas } from '../SlideFrame';

const OPERATIONAL_STEPS = [
  { label: 'Receber a demanda', isTransitioned: false },
  { label: 'Executar o solicitado', isTransitioned: true },
  { label: 'Desenvolver a ferramenta', isTransitioned: true },
  { label: 'Entregar a solução', isTransitioned: false },
  { label: 'Acompanhar resultados', isTransitioned: false },
];

const STRATEGIC_STEPS = [
  { label: 'Receber a demanda', isEvolved: false },
  { label: 'Questionar o processo', isEvolved: true },
  { label: 'Identificar a causa do problema', isEvolved: true },
  { label: 'Avaliar alternativas', isEvolved: true },
  { label: 'Propor melhorias', isEvolved: true },
  { label: 'Entregar a solução', isEvolved: false },
  { label: 'Acompanhar resultados', isEvolved: false },
];

export function SlideThree() {
  return (
    <SlideCanvas
      slideNumber={3}
      totalSlides={6}
      sectionTitle="Da atuação operacional à atuação estratégica"
      hideFooterLabel
    >
      <div className="flex flex-col justify-between h-full gap-4">
        {/* Title Row */}
        <div className="shrink-0">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C81E32] mb-1">
            02 · Da atuação operacional à atuação estratégica
          </p>
          <h1 className="font-display text-[33px] leading-[1.12] font-bold tracking-tight text-slate-900">
            Evolução do perfil de atuação da equipe
          </h1>
        </div>

        {/* Two-Column Visual Comparison */}
        <div className="grid grid-cols-11 gap-4 items-stretch flex-1 min-h-0">
          {/* Column 1: Operational */}
          <div className="col-span-5 bg-[#F5F7FA] border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-200/90">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 block mb-0.5">
                    Base técnica existente
                  </span>
                  <h2 className="font-display text-[20px] font-bold text-slate-800">
                    Atuação operacional
                  </h2>
                </div>
                <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 text-slate-600 flex items-center justify-center shrink-0">
                  <Wrench className="w-[18px] h-[18px]" strokeWidth={1.8} />
                </div>
              </div>

              <div className="flex flex-col items-stretch gap-1">
                {OPERATIONAL_STEPS.map((step, index) => (
                  <div key={step.label} className="flex flex-col items-center">
                    <div
                      className={`w-full rounded-lg px-4 py-2 flex items-center justify-between gap-3 border ${
                        step.isTransitioned
                          ? 'bg-slate-200/55 border-slate-300/80'
                          : 'bg-white border-slate-200/90'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`text-[12px] font-semibold tabular-nums w-5 shrink-0 ${
                            step.isTransitioned ? 'text-slate-500' : 'text-slate-400'
                          }`}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`text-[14.5px] ${
                            step.isTransitioned
                              ? 'font-medium text-slate-700'
                              : index === OPERATIONAL_STEPS.length - 1
                                ? 'font-semibold text-slate-900'
                                : 'font-medium text-slate-700'
                          }`}
                        >
                          {step.label}
                        </span>
                      </div>
                      {step.isTransitioned && (
                        <span className="text-[10.5px] font-medium text-slate-500 shrink-0">
                          Foco anterior
                        </span>
                      )}
                    </div>
                    {index < OPERATIONAL_STEPS.length - 1 && (
                      <ArrowDown className="w-3.5 h-3.5 text-slate-400 my-1" strokeWidth={2} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 mt-3 border-t border-slate-200/80 text-[12.5px] text-slate-600">
              Capacidade técnica consolidada na entrega de ferramentas e controles.
            </div>
          </div>

          {/* Center Complementary Bridge */}
          <div className="col-span-1 flex flex-col items-center justify-center gap-2 text-center">
            <div className="w-10 h-10 rounded-full bg-[#FFF1F2] border border-rose-200 text-[#C81E32] flex items-center justify-center">
              <ArrowRight className="w-5 h-5" strokeWidth={2} />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">
              Amplia
            </span>
          </div>

          {/* Column 2: Strategic */}
          <div className="col-span-5 bg-white border-[1.5px] border-[#C81E32]/35 rounded-xl p-4 flex flex-col justify-between shadow-[0_8px_24px_-8px_rgba(200,30,50,0.1)]">
            <div>
              <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-200/90">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C81E32] block mb-0.5">
                    Evolução institucional
                  </span>
                  <h2 className="font-display text-[20px] font-bold text-slate-900">
                    Atuação estratégica
                  </h2>
                </div>
                <div className="w-9 h-9 rounded-lg bg-[#FFF1F2] text-[#C81E32] flex items-center justify-center shrink-0">
                  <Compass className="w-[18px] h-[18px]" strokeWidth={1.9} />
                </div>
              </div>

              <div className="grid grid-cols-1">
                {STRATEGIC_STEPS.map((step, index) => (
                  <div key={step.label} className="flex flex-col items-center">
                    <div
                      className={`w-full rounded-lg px-3.5 py-1.5 flex items-center justify-between gap-3 border ${
                        step.isEvolved
                          ? 'bg-[#FFF5F6] border-[#C81E32]/30 shadow-[0_1px_3px_rgba(200,30,50,0.06)]'
                          : 'bg-[#FAFBFD] border-slate-200/90'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`text-[11.5px] font-bold tabular-nums w-5 shrink-0 ${
                            step.isEvolved ? 'text-[#C81E32]' : 'text-slate-400'
                          }`}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`text-[13.5px] leading-snug ${
                            step.isEvolved
                              ? 'font-semibold text-slate-900'
                              : index === STRATEGIC_STEPS.length - 1
                                ? 'font-bold text-slate-900'
                                : 'font-medium text-slate-700'
                          }`}
                        >
                          {step.label}
                        </span>
                      </div>
                      {step.isEvolved && (
                        <span className="text-[10.5px] font-semibold text-[#C81E32] shrink-0">
                          Evolução
                        </span>
                      )}
                    </div>
                    {index < STRATEGIC_STEPS.length - 1 && (
                      <ArrowDown className="w-3 h-3 text-[#C81E32]/55 my-0.5" strokeWidth={2} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 mt-2 border-t border-slate-200/80 text-[12px] font-medium text-slate-700">
              Foco na causa raiz, impacto humano, viabilidade e sustentabilidade dos resultados.
            </div>
          </div>
        </div>

      </div>
    </SlideCanvas>
  );
}
