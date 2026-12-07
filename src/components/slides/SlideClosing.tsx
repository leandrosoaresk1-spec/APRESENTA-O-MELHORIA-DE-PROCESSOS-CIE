import { SantaCasaLogo } from '../SlideFrame';

export function SlideClosing() {
  return (
    <div className="w-[1280px] h-[720px] bg-white text-slate-900 flex flex-col justify-between px-14 py-10 relative overflow-hidden select-text">
      {/* Subtle bottom institutional accent bar */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[5px] bg-gradient-to-r from-slate-200 via-[#C81E32]/70 to-[#C81E32]"
        aria-hidden="true"
      />

      {/* Minimal geometric background accent */}
      <svg
        viewBox="0 0 520 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute -left-28 -top-28 w-[460px] h-[460px] opacity-[0.04]"
        aria-hidden="true"
      >
        <circle cx="260" cy="260" r="210" stroke="#C81E32" strokeWidth="2" />
        <circle cx="260" cy="260" r="145" stroke="#1E293B" strokeWidth="1.5" strokeDasharray="6 8" />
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

      {/* Centered Thank You & Motivational Quote */}
      <main className="flex-1 flex flex-col items-center justify-center text-center max-w-4xl mx-auto relative z-10 px-6">
        <div className="mb-6">
          <SantaCasaLogo className="h-12 w-auto" />
        </div>

        <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#C81E32] mb-3">
          Encerramento
        </p>

        <h1 className="font-display text-[56px] leading-[1.08] font-bold tracking-tight text-slate-900 mb-8">
          Obrigado.
        </h1>

        <div className="w-full py-7 px-10 border-y border-slate-200 bg-[#FAFBFD] rounded-xl mb-6">
          <p className="font-display text-[22px] leading-relaxed font-semibold text-slate-900 text-balance">
            <span className="text-[#C81E32] mr-1.5" aria-hidden="true">
              “
            </span>
            A excelência técnica nos permite construir soluções. O pensamento crítico nos permite
            transformar processos.
            <span className="text-[#C81E32] ml-1" aria-hidden="true">
              ”
            </span>
          </p>
        </div>

        <p className="text-[14.5px] text-slate-600">
          Central de Informações Estratégicas (CIE) · Santa Casa BH
        </p>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="flex items-center justify-between pt-5 border-t border-slate-200/80 text-[12.5px] text-slate-500 relative z-10">
        <span>Metodologia de Elaboração e Otimização de Processos</span>

        <div className="font-display font-semibold text-slate-700 tabular-nums tracking-wide">
          06 / 06
        </div>
      </footer>
    </div>
  );
}
