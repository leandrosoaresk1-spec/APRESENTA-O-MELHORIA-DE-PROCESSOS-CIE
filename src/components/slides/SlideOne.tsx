import {
  Brain,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Network,
  TrendingUp,
} from 'lucide-react';
import { SlideCanvas } from '../SlideFrame';

const BASE_ITEMS = [
  'Excelência técnica',
  'Domínio de ferramentas',
  'Capacidade de entrega',
];

const EVOLUTION_ITEMS = [
  {
    icon: Brain,
    title: 'Pensamento crítico',
    question: 'Por que fazemos dessa forma?',
  },
  {
    icon: HeartHandshake,
    title: 'Percepção humana',
    question: 'O que as pessoas realmente precisam?',
  },
  {
    icon: Compass,
    title: 'Proatividade',
    question: 'O que podemos antecipar?',
  },
  {
    icon: Network,
    title: 'Visão sistêmica',
    question: 'Quem será impactado?',
  },
  {
    icon: TrendingUp,
    title: 'Melhoria contínua',
    question: 'O que podemos fazer melhor?',
  },
];

export function SlideOne() {
  return (
    <SlideCanvas
      slideNumber={2}
      totalSlides={6}
      sectionTitle="Uma nova perspectiva de atuação"
    >
      <div className="flex flex-col justify-between h-full gap-6">
        {/* Title */}
        <div className="shrink-0">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C81E32] mb-1.5">
            01 · Uma nova perspectiva de atuação
          </p>
          <h1 className="font-display text-[40px] leading-[1.1] font-bold tracking-tight text-slate-900 text-balance">
            Além da execução: uma atuação estratégica.
          </h1>
        </div>

        {/* Two Main Blocks: Nossa base & Nossa evolução */}
        <div className="grid grid-cols-12 gap-10 items-center flex-1 min-h-0">
          {/* Block 1: Nossa base */}
          <div className="col-span-4 bg-[#F6F8FA] rounded-2xl p-8 flex flex-col justify-center">
            <div className="pb-4 mb-6 border-b border-slate-200/90">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-slate-500 block mb-1">
                Competência consolidada
              </span>
              <h2 className="font-display text-[26px] font-bold text-slate-900 leading-tight">
                Nossa base
              </h2>
            </div>

            <ul className="space-y-5">
              {BASE_ITEMS.map((item) => (
                <li key={item} className="flex items-center gap-3.5">
                  <CheckCircle2
                    className="w-6 h-6 text-[#C81E32] shrink-0"
                    strokeWidth={1.9}
                  />
                  <span className="font-display text-[19px] font-semibold text-slate-800">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Block 2: Nossa evolução (open minimalist layout without card clutter) */}
          <div className="col-span-8 flex flex-col justify-center">
            <div className="pb-3 mb-2 border-b border-slate-200/90 flex items-baseline justify-between">
              <h2 className="font-display text-[26px] font-bold text-[#C81E32] leading-tight">
                Nossa evolução
              </h2>
              <span className="text-[12.5px] font-medium text-slate-500">
                Reflexão para cada entrega
              </span>
            </div>

            <div className="divide-y divide-slate-200/80">
              {EVOLUTION_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="py-4 flex items-center gap-5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#FFF1F2] text-[#C81E32] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" strokeWidth={1.9} />
                    </div>

                    <div className="w-[210px] shrink-0 font-display text-[18.5px] font-bold text-slate-900">
                      {item.title}
                    </div>

                    <div className="flex-1 text-[17.5px] font-medium text-slate-600">
                      {item.question}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </SlideCanvas>
  );
}
