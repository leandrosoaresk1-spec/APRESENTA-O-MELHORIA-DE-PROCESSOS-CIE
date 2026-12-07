import React, { useEffect, useRef, useState } from 'react';

interface SlideFrameProps {
  slideNumber: number;
  totalSlides: number;
  sectionTitle: string;
  hideFooterLabel?: boolean;
  children: React.ReactNode;
}

const SANTA_CASA_LOGO_URL = 'https://santacasabh.org.br/wp-content/uploads/2023/05/logo-gscbh.png';

export function SantaCasaEmblem({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 29.2C17.4 29.2 16.8 29 16.3 28.6C10.1 23.6 3.5 18.1 3.5 11.2C3.5 6.4 7.3 2.8 11.9 2.8C14.7 2.8 17.1 4.2 18.4 6.4C19.7 4.2 22.1 2.8 24.9 2.8C29.5 2.8 33.3 6.4 33.3 11.2C33.3 14.5 31.6 17.6 28.5 20.6"
        stroke="#C81E32"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.6 10.6C12.8 8.9 15.1 8.9 16.7 10.6L18.4 12.4L20.1 10.6C21.7 8.9 24.1 9.1 25.2 11C26.3 12.8 25.5 15.5 23.3 17.6L18.4 22.2"
        stroke="#E11D48"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SantaCasaLogo({ className = 'h-8 w-auto' }: { className?: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="inline-flex items-center gap-2.5 shrink-0">
        <SantaCasaEmblem className="w-7 h-6 shrink-0" />
        <span className="font-display font-semibold text-slate-900 text-[13.5px]">
          Santa Casa BH
        </span>
      </div>
    );
  }

  return (
    <img
      src={SANTA_CASA_LOGO_URL}
      alt="Logo Grupo Santa Casa BH"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${className} object-contain shrink-0`}
    />
  );
}

export function SlideCanvas({
  slideNumber,
  totalSlides,
  sectionTitle,
  hideFooterLabel = false,
  children,
}: SlideFrameProps) {
  return (
    <div className="w-[1280px] h-[720px] bg-white text-slate-900 flex flex-col justify-between px-14 py-9 relative overflow-hidden select-text">
      {/* Subtle geometric institutional corner accent */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-[420px] h-[4px] bg-gradient-to-l from-[#C81E32] via-[#C81E32]/40 to-transparent"
        aria-hidden="true"
      />

      {/* Institutional Slide Header */}
      <header className="flex items-center justify-between pb-4 border-b border-slate-200/90 shrink-0">
        <div className="flex items-center gap-4">
          <SantaCasaLogo className="h-8 w-auto" />
        </div>

        <span className="text-[13px] font-medium tracking-wide text-slate-600">
          Central de Informações Estratégicas (CIE)
        </span>
      </header>

      {/* Main Slide Body */}
      <main className="flex-1 flex flex-col justify-center py-4 min-h-0">{children}</main>

      {/* Quiet Institutional Slide Footer */}
      <footer
        className={`flex items-center pt-3.5 border-t border-slate-200/80 text-[12px] text-slate-500 shrink-0 ${
          hideFooterLabel ? 'justify-end' : 'justify-between'
        }`}
      >
        {!hideFooterLabel && (
          <div className="flex items-center gap-2">
            <span className="font-medium text-slate-700">{sectionTitle}</span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span>Metodologia de Elaboração e Otimização de Processos</span>
          </div>
        )}

        <div className="font-display font-semibold text-slate-700 tabular-nums tracking-wide">
          {String(slideNumber).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
        </div>
      </footer>
    </div>
  );
}

interface ResponsiveStageProps {
  children: React.ReactNode;
}

export function ResponsiveSlideStage({ children }: ResponsiveStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;
      const { clientWidth, clientHeight } = containerRef.current;
      const scaleX = clientWidth / 1280;
      const scaleY = clientHeight / 720;
      setScale(Math.min(scaleX, scaleY));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    window.addEventListener('resize', updateScale);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex items-center justify-center overflow-hidden"
    >
      <div
        style={{
          width: 1280,
          height: 720,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
        className="shrink-0 rounded-xl shadow-[0_20px_60px_-15px_rgba(15,23,42,0.14)] ring-1 ring-slate-900/8 overflow-hidden bg-white"
      >
        {children}
      </div>
    </div>
  );
}
