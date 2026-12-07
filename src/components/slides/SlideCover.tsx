import { ArrowRight } from 'lucide-react';
import { SantaCasaLogo } from '../SlideFrame';

interface SlideCoverProps {
  onStart?: () => void;
}

export function SlideCover({ onStart }: SlideCoverProps) {
  return (
    <div className="w-[1280px] h-[720px] bg-white text-slate-900 flex flex-col justify-between px-14 py-10 relative overflow-hidden select-text">
      {/* Subtle top institutional accent bar */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-[5px] bg-gradient-to-r from-[#C81E32] via-[#C81E32]/70 to-slate-200"
        aria-hidden="true"
      />

      {/* Minimal geometric background accent */}
      <svg
        viewBox="0 0 520 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute -right-24 -bottom-28 w-[500px] h-[500px] opacity-[0.045]"
        aria-hidden="true"
      >
        <circle cx="260" cy="260" r="220" stroke="#C81E32" strokeWidth="2" />
        <circle cx="260" cy="260" r="160" stroke="#1E293B" strokeWidth="1.5" strokeDasharray="6 8" />
        <circle cx="260" cy="260" r="95" stroke="#C81E32" strokeWidth="1.5" />
      </svg>

      {/* Top Institutional Header */}
      <header className="flex items-center justify-between pb-5 border-b border-slate-200/90 relative z-10">
        <div className="flex items-center gap-4">
          <SantaCasaLogo className="h-9 w-auto" />
        </div>

        <span className="text-[14px] font-medium text-slate-600">
          Central de Informações Estratégicas (CIE)
        </span>
      </header>

      {/* Main Cover Centerpiece */}
      <main className="flex-1 flex flex-col justify-center max-w-4xl relative z-10 py-6">
        <h1 className="font-display text-[52px] leading-[1.08] font-bold tracking-tight text-slate-900 text-balance mb-6">
          Metodologia de Elaboração e Otimização de Processos
        </h1>

        <p className="text-[20px] leading-relaxed text-slate-600 max-w-3xl text-balance mb-10">
          A evolução da atuação da equipe: fortalecendo o pensamento crítico, a percepção humana,
          a proatividade, a visão sistêmica e a melhoria contínua.
        </p>

        {onStart && (
          <div className="no-print">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 text-[14px] font-semibold text-white bg-slate-900 hover:bg-[#C81E32] rounded-lg transition-colors cursor-pointer"
            >
              <span>Iniciar apresentação</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="flex items-center justify-between pt-5 border-t border-slate-200/80 text-[12.5px] text-slate-500 relative z-10">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="font-medium text-slate-700">Pensamento crítico</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Escuta ativa</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Proatividade</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Visão sistêmica</span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Melhoria contínua</span>
        </div>

        <div className="font-display font-semibold text-slate-700 tabular-nums tracking-wide shrink-0">
          01 / 06
        </div>
      </footer>
    </div>
  );
}
