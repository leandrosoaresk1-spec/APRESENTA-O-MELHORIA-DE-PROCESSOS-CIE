import {
  BarChart3,
  Ear,
  Eye,
  HelpCircle,
  Minimize2,
  SearchCheck,
} from 'lucide-react';
import { SlideCanvas } from '../SlideFrame';

const COMMITMENT_PRINCIPLES = [
  {
    icon: Ear,
    verb: 'Ouvir',
    clause: 'antes de propor.',
  },
  {
    icon: Eye,
    verb: 'Compreender',
    clause: 'antes de executar.',
  },
  {
    icon: SearchCheck,
    verb: 'Investigar',
    clause: 'antes de concluir.',
  },
  {
    icon: HelpCircle,
    verb: 'Questionar',
    clause: 'antes de automatizar.',
  },
  {
    icon: Minimize2,
    verb: 'Simplificar',
    clause: 'antes de criar.',
  },
  {
    icon: BarChart3,
    verb: 'Mensurar',
    clause: 'antes de concluir a entrega.',
  },
];

export function SlideFour() {
  return (
    <SlideCanvas
      slideNumber={5}
      totalSlides={6}
      sectionTitle="O que muda na nossa atuação?"
    >
      <div className="flex flex-col justify-between h-full gap-5">
        {/* Title & Subtitle (no upper-right paragraph) */}
        <div className="shrink-0">
          <h1 className="font-display text-[38px] leading-[1.12] font-bold tracking-tight text-slate-900">
            O que muda na nossa atuação?
          </h1>
          <p className="font-display text-[17px] font-semibold text-[#C81E32] mt-1">
            Nosso compromisso
          </p>
        </div>

        {/* 3x2 Principles Grid (no card numbering, no explanatory descriptions) */}
        <div className="grid grid-cols-3 grid-rows-2 gap-5 flex-1 min-h-0">
          {COMMITMENT_PRINCIPLES.map((principle) => {
            const Icon = principle.icon;
            return (
              <div
                key={principle.verb}
                className="bg-[#FAFBFD] border border-slate-200/90 rounded-2xl px-6 py-5 flex items-center gap-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
              >
                <div className="w-14 h-14 rounded-xl bg-[#FFF1F2] text-[#C81E32] flex items-center justify-center shrink-0">
                  <Icon className="w-7 h-7" strokeWidth={1.9} />
                </div>

                <h2 className="font-display leading-snug min-w-0">
                  <span className="block text-[25px] font-bold text-[#C81E32] leading-tight">
                    {principle.verb}
                  </span>
                  <span className="block text-[18.5px] font-semibold text-slate-800 mt-0.5">
                    {principle.clause}
                  </span>
                </h2>
              </div>
            );
          })}
        </div>

        {/* Institutional Red Closing Band */}
        <div className="bg-[#C81E32] text-white rounded-xl py-4.5 px-10 flex items-center justify-center text-center shrink-0">
          <p className="font-display text-[19px] leading-snug font-semibold tracking-tight text-balance">
            “Não basta entregar o que foi solicitado. Precisamos entregar o que realmente gera
            valor.”
          </p>
        </div>
      </div>
    </SlideCanvas>
  );
}
