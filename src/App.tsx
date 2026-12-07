import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Printer } from 'lucide-react';
import { SLIDE_TITLES } from './data/presentationData';
import { ResponsiveSlideStage } from './components/SlideFrame';
import { SlideCover } from './components/slides/SlideCover';
import { SlideOne } from './components/slides/SlideOne';
import { SlideTwo } from './components/slides/SlideTwo';
import { SlideThree } from './components/slides/SlideThree';
import { SlideFour } from './components/slides/SlideFour';
import { SlideClosing } from './components/slides/SlideClosing';

const TOTAL_SLIDES = 6;

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const deckContainerRef = useRef<HTMLDivElement>(null);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(Math.max(0, Math.min(TOTAL_SLIDES - 1, index)));
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev < TOTAL_SLIDES - 1 ? prev + 1 : prev));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement && deckContainerRef.current) {
        await deckContainerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted in embedded preview iframes; gracefully ignore
    }
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault();
        nextSlide();
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        prevSlide();
      } else if (event.key >= '1' && event.key <= String(TOTAL_SLIDES)) {
        event.preventDefault();
        goToSlide(Number(event.key) - 1);
      } else if (event.key.toLowerCase() === 'f') {
        event.preventDefault();
        void toggleFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToSlide, nextSlide, prevSlide, toggleFullscreen]);

  const renderActiveSlide = () => {
    switch (currentSlide) {
      case 0:
        return <SlideCover onStart={nextSlide} />;
      case 1:
        return <SlideOne />;
      case 2:
        return <SlideThree />;
      case 3:
        return <SlideTwo />;
      case 4:
        return <SlideFour />;
      case 5:
        return <SlideClosing />;
      default:
        return <SlideCover onStart={nextSlide} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Screen Presentation Shell */}
      <div
        ref={deckContainerRef}
        className="no-print h-screen w-screen flex flex-col bg-[#EEF1F4] text-slate-900 overflow-hidden"
      >
        {/* Clean 3-Zone Top Bar */}
        <header className="h-14 px-6 bg-white border-b border-slate-200/90 flex items-center justify-between gap-8 shrink-0">
          {/* Zone 1: Single-line Wordmark */}
          <span className="font-display text-[15px] font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            CIE · Santa Casa BH
          </span>

          {/* Zone 2: Slide Navigation Tabs */}
          <nav
            aria-label="Navegação dos slides"
            className="hidden lg:flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
          >
            {SLIDE_TITLES.map((slide, index) => {
              const isActive = currentSlide === index;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(index)}
                  className={`px-2.5 py-1.5 text-[12px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {String(slide.id).padStart(2, '0')}. {slide.shortLabel}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex items-center gap-2 px-4 py-2 text-[12.5px] font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>Sair da tela cheia</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Apresentar</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Centered 16:9 Widescreen Slide Viewport */}
        <div className="flex-1 min-h-0 p-4 sm:p-6 flex items-center justify-center">
          <ResponsiveSlideStage>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full"
              >
                {renderActiveSlide()}
              </motion.div>
            </AnimatePresence>
          </ResponsiveSlideStage>
        </div>

        {/* Bottom Presenter Control Rail */}
        <div className="h-12 px-6 bg-white border-t border-slate-200/90 flex items-center justify-between gap-4 shrink-0">
          <div className="text-[12.5px] text-slate-500 truncate">
            <span className="font-medium text-slate-700">
              {SLIDE_TITLES[currentSlide].title}
            </span>
            <span className="hidden sm:inline text-slate-400 ml-2">
              · Use as setas ← → para navegar
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Exportar PDF</span>
            </button>

            <div className="h-4 w-px bg-slate-200" aria-hidden="true" />

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prevSlide}
                disabled={currentSlide === 0}
                aria-label="Slide anterior"
                className="p-1.5 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[12.5px] font-semibold text-slate-700 tabular-nums px-2 whitespace-nowrap">
                {currentSlide + 1} / {TOTAL_SLIDES}
              </span>
              <button
                type="button"
                onClick={nextSlide}
                disabled={currentSlide === TOTAL_SLIDES - 1}
                aria-label="Próximo slide"
                className="p-1.5 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Print / Export PDF View: renders all 6 slides sequentially in 16:9 landscape */}
      <div className="hidden print-deck">
        <div className="print-slide">
          <SlideCover />
        </div>
        <div className="print-slide">
          <SlideOne />
        </div>
        <div className="print-slide">
          <SlideThree />
        </div>
        <div className="print-slide">
          <SlideTwo />
        </div>
        <div className="print-slide">
          <SlideFour />
        </div>
        <div className="print-slide">
          <SlideClosing />
        </div>
      </div>
    </MotionConfig>
  );
}
