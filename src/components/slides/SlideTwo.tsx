import React, { useRef, useState } from 'react';
import {
  Activity,
  BadgeCheck,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Layers,
  Rocket,
  Search,
} from 'lucide-react';
import { POP_FLOWCHART_STAGES } from '../../data/presentationData';
import { SlideCanvas } from '../SlideFrame';

const STAGE_ICONS: Record<number, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  1: ClipboardList,
  2: Search,
  3: Layers,
  4: CheckSquare,
  5: BadgeCheck,
  6: Rocket,
  7: Activity,
};

interface NodePosition {
  id: number;
  left: string;
  top: string;
}

// Faithful spatial mapping of the POP circular diagram
const NODE_POSITIONS: NodePosition[] = [
  { id: 1, left: '50%', top: '12%' },
  { id: 2, left: '83%', top: '32%' },
  { id: 3, left: '83%', top: '68%' },
  { id: 4, left: '50%', top: '88%' },
  { id: 5, left: '17%', top: '68%' },
  { id: 6, left: '17%', top: '32%' },
  { id: 7, left: '50%', top: '50%' },
];

export function SlideTwo() {
  const [selectedStageId, setSelectedStageId] = useState<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  const handleSelectStage = (stageId: number) => {
    setSelectedStageId((prev) => {
      const next = prev === stageId ? null : stageId;
      if (next !== null) {
        cardRefs.current[next]?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      }
      return next;
    });
  };

  const scrollPanel = (direction: 'up' | 'down') => {
    if (!scrollContainerRef.current) return;
    scrollContainerRef.current.scrollBy({
      top: direction === 'down' ? 180 : -180,
      behavior: 'smooth',
    });
  };

  return (
    <SlideCanvas
      slideNumber={4}
      totalSlides={6}
      sectionTitle="Nossa metodologia de trabalho"
    >
      <div className="flex flex-col justify-between h-full gap-3 min-h-0">
        {/* Title Row */}
        <div className="flex items-end justify-between gap-8 shrink-0">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C81E32] mb-1">
              03 · Nossa metodologia de trabalho
            </p>
            <h1 className="font-display text-[32px] leading-[1.12] font-bold tracking-tight text-slate-900">
              Fluxo circular de elaboração e otimização de processos
            </h1>
          </div>
          <p className="text-[12.5px] text-slate-500 text-right max-w-xs">
            Clique em qualquer etapa do fluxo ou role o painel ao lado
          </p>
        </div>

        {/* Main 2-Zone Stage: Circular Flowchart (Left) + Scrollable All 7 Stages (Right) */}
        <div className="grid grid-cols-12 gap-5 items-stretch flex-1 min-h-0">
          {/* Circular Flowchart Container */}
          <div className="col-span-8 relative bg-[#FAFBFD] border border-slate-200/90 rounded-xl overflow-hidden">
            {/* SVG Circular Flow Connectors matching POP diagram */}
            <svg
              viewBox="0 0 760 470"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="arrow-flow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
                </marker>
                <marker
                  id="arrow-feedback"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#C81E32" />
                </marker>
              </defs>

              {/* Subtle orbital guide ring */}
              <ellipse
                cx="380"
                cy="235"
                rx="252"
                ry="178"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="1.25"
                strokeDasharray="4 5"
              />

              {/* 1 -> 2 (Top center to upper right) */}
              <path
                d="M 502 58 Q 596 64 628 102"
                fill="none"
                stroke="#475569"
                strokeWidth="2"
                strokeLinecap="round"
                markerEnd="url(#arrow-flow)"
              />
              {/* 2 -> 3 (Upper right to lower right) */}
              <path
                d="M 631 198 L 631 278"
                fill="none"
                stroke="#475569"
                strokeWidth="2"
                strokeLinecap="round"
                markerEnd="url(#arrow-flow)"
              />
              {/* 3 -> 4 (Lower right to bottom center) */}
              <path
                d="M 624 360 Q 592 406 502 414"
                fill="none"
                stroke="#475569"
                strokeWidth="2"
                strokeLinecap="round"
                markerEnd="url(#arrow-flow)"
              />
              {/* 4 -> 5 (Bottom center to lower left) */}
              <path
                d="M 258 414 Q 168 406 136 360"
                fill="none"
                stroke="#475569"
                strokeWidth="2"
                strokeLinecap="round"
                markerEnd="url(#arrow-flow)"
              />
              {/* 5 -> 6 (Lower left to upper left) */}
              <path
                d="M 129 278 L 129 194"
                fill="none"
                stroke="#475569"
                strokeWidth="2"
                strokeLinecap="round"
                markerEnd="url(#arrow-flow)"
              />
              {/* 6 -> 1 (Upper left to top center) */}
              <path
                d="M 136 108 Q 168 64 258 58"
                fill="none"
                stroke="#475569"
                strokeWidth="2"
                strokeLinecap="round"
                markerEnd="url(#arrow-flow)"
              />

              {/* Continuous feedback lines from 7. Monitorar (center) */}
              <line
                x1="380"
                y1="190"
                x2="380"
                y2="98"
                stroke="#C81E32"
                strokeOpacity="0.48"
                strokeWidth="1.5"
                strokeDasharray="3 4"
                markerEnd="url(#arrow-feedback)"
              />
              <line
                x1="484"
                y1="204"
                x2="540"
                y2="176"
                stroke="#C81E32"
                strokeOpacity="0.48"
                strokeWidth="1.5"
                strokeDasharray="3 4"
                markerEnd="url(#arrow-feedback)"
              />
            </svg>

            {/* 7 Flowchart Nodes */}
            {NODE_POSITIONS.map((pos) => {
              const stage = POP_FLOWCHART_STAGES.find((s) => s.id === pos.id)!;
              const Icon = STAGE_ICONS[stage.id];
              const isSelected = selectedStageId === stage.id;
              const isCenter = stage.id === 7;

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleSelectStage(stage.id)}
                  style={{
                    left: pos.left,
                    top: pos.top,
                    borderColor: stage.borderTint,
                    backgroundColor: stage.isNew ? stage.bgTint : '#FFFFFF',
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 text-left rounded-xl transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 cursor-pointer ${
                    isCenter ? 'w-[242px] px-3.5 py-3' : 'w-[218px] px-3 py-2.5'
                  } ${
                    stage.isNew
                      ? 'border-2 shadow-[0_8px_22px_-6px_rgba(15,23,42,0.14)] ring-4 ' +
                        (stage.id === 2 ? 'ring-blue-500/12' : 'ring-[#C81E32]/12')
                      : 'border-[1.5px] shadow-[0_2px_8px_rgba(15,23,42,0.05)] hover:shadow-md'
                  } ${isSelected ? 'scale-[1.03] ring-4 ring-slate-900/15' : 'hover:scale-[1.015]'}`}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      style={{ backgroundColor: stage.borderTint }}
                      className="w-8 h-8 rounded-lg text-white flex items-center justify-center shrink-0"
                    >
                      <Icon className="w-4 h-4" strokeWidth={2} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-[13.5px] font-bold text-slate-900 leading-tight tabular-nums">
                        {stage.id}. {stage.title}
                      </div>
                      <div className="text-[11.5px] text-slate-600 leading-snug mt-0.5">
                        {stage.subtitle}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Panel: Scrollable list of ALL 7 descriptive stages */}
          <div className="col-span-4 flex flex-col gap-2.5 min-h-0 h-full">
            {/* Compact Scroll Header */}
            <div className="flex items-center justify-between px-1 shrink-0">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-slate-600">
                Etapas da metodologia (1–7)
              </span>
              <div className="flex items-center gap-1 no-print">
                <button
                  type="button"
                  onClick={() => scrollPanel('up')}
                  aria-label="Rolar etapas para cima"
                  className="p-1 rounded border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <ChevronUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollPanel('down')}
                  aria-label="Rolar etapas para baixo"
                  className="p-1 rounded border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Scrollable Stack of all 7 Stages */}
            <div
              ref={scrollContainerRef}
              className="flex-1 min-h-0 overflow-y-auto thin-scroll pr-1.5 space-y-2.5 scroll-smooth"
            >
              {POP_FLOWCHART_STAGES.map((stage) => {
                const Icon = STAGE_ICONS[stage.id];
                const isSelected = selectedStageId === stage.id;

                return (
                  <button
                    key={stage.id}
                    ref={(el) => {
                      cardRefs.current[stage.id] = el;
                    }}
                    type="button"
                    onClick={() => handleSelectStage(stage.id)}
                    style={{
                      backgroundColor: stage.isNew ? stage.bgTint : '#FFFFFF',
                      borderColor: isSelected
                        ? stage.borderTint
                        : stage.isNew
                          ? stage.borderTint
                          : '#E2E8F0',
                    }}
                    className={`w-full text-left rounded-xl p-3.5 transition-all cursor-pointer border ${
                      stage.isNew ? 'border-[1.5px]' : 'hover:border-slate-300'
                    } ${isSelected ? 'ring-2 ring-slate-900/15 shadow-sm' : ''}`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        style={{ color: stage.isNew ? stage.color : '#64748B' }}
                        className="text-[10.5px] font-bold uppercase tracking-[0.12em]"
                      >
                        Etapa {stage.id}
                      </span>
                      <span style={{ color: stage.color }} className="shrink-0">
                        <Icon className="w-3.5 h-3.5" strokeWidth={2} />
                      </span>
                    </div>

                    <h2 className="font-display text-[15px] font-bold text-slate-900 mb-1.5 tabular-nums">
                      {stage.id}. {stage.title} —{' '}
                      <span className="font-semibold text-slate-700">{stage.subtitle}</span>
                    </h2>

                    <ul className="space-y-1 text-[12px] text-slate-700 leading-snug">
                      {stage.popHighlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            style={{ backgroundColor: stage.borderTint }}
                            className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </button>
                );
              })}
            </div>

            {/* Synthesis footer inside right panel */}
            <div className="bg-[#F5F7FA] border border-slate-200 rounded-lg px-3.5 py-2 text-[11.5px] text-slate-600 leading-snug shrink-0">
              A finalização da demanda não encerra as oportunidades de melhoria do processo.
            </div>
          </div>
        </div>
      </div>
    </SlideCanvas>
  );
}
