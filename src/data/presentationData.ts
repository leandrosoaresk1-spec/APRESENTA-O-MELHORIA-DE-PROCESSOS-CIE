export interface FlowchartStage {
  id: number;
  title: string;
  subtitle: string;
  isNew: boolean;
  color: string;
  bgTint: string;
  borderTint: string;
  popHighlights: string[];
}

export const POP_FLOWCHART_STAGES: FlowchartStage[] = [
  {
    id: 1,
    title: 'Coletar',
    subtitle: 'Entender a demanda',
    isNew: false,
    color: '#B45309',
    bgTint: '#FFFBEB',
    borderTint: '#F59E0B',
    popHighlights: [
      'Recebimento da demanda ou busca ativa de melhoria',
      'Reunião inicial e brainstorm para direcionamento',
      'Aplicação do 5W2H para clareza do problema',
    ],
  },
  {
    id: 2,
    title: 'Diagnosticar',
    subtitle: 'Analisar o problema',
    isNew: true,
    color: '#1D4ED8',
    bgTint: '#EFF6FF',
    borderTint: '#2563EB',
    popHighlights: [
      'Análise crítica da demanda e do processo atual',
      'Identificação de necessidades explícitas e implícitas',
      'Investigação das causas, gargalos, riscos e retrabalhos',
      'Avaliação dos impactos sobre pessoas e alternativas',
    ],
  },
  {
    id: 3,
    title: 'Organizar',
    subtitle: 'Construir a solução',
    isNew: false,
    color: '#0F766E',
    bgTint: '#F0FDFA',
    borderTint: '#0D9488',
    popHighlights: [
      'Definição final da solução e ferramentas adequadas',
      'Recebimento, análise e tratamento dos dados (LGPD)',
      'Construção da solução alinhada ao diagnóstico',
    ],
  },
  {
    id: 4,
    title: 'Testar',
    subtitle: 'Verificar e ajustar',
    isNew: false,
    color: '#6D28D9',
    bgTint: '#F5F3FF',
    borderTint: '#7C3AED',
    popHighlights: [
      'Testes internos para eliminar inconsistências',
      'Apresentação da 1ª versão e treinamento do usuário',
      'Ajustes refinados antes da validação final',
    ],
  },
  {
    id: 5,
    title: 'Validar',
    subtitle: 'Confirmar a adequação',
    isNew: false,
    color: '#15803D',
    bgTint: '#F0FDF4',
    borderTint: '#16A34A',
    popHighlights: [
      'Validação final de dados e informações com o solicitante',
      'Oficialização da nova rotina e produção assistida',
      'Acompanhamento inicial até a maturação do processo',
    ],
  },
  {
    id: 6,
    title: 'Disponibilizar',
    subtitle: 'Implementar',
    isNew: false,
    color: '#C2410C',
    bgTint: '#FFF7ED',
    borderTint: '#EA580C',
    popHighlights: [
      'Estratégia de comunicação e divulgação institucional',
      'Verificação contínua de inconsistências',
      'Registro de evidências, backup e contingência',
    ],
  },
  {
    id: 7,
    title: 'Monitorar',
    subtitle: 'Mensurar resultados e promover melhorias',
    isNew: true,
    color: '#C81E32',
    bgTint: '#FFF1F2',
    borderTint: '#C81E32',
    popHighlights: [
      'Acompanhamento da utilização e adesão dos usuários',
      'Verificação se a solução atende à necessidade inicial',
      'Registro de lições aprendidas e novas melhorias',
      'Retorno a etapas anteriores sempre que necessário',
    ],
  },
];

export const SLIDE_TITLES = [
  { id: 1, shortLabel: 'Capa', title: 'Metodologia de Elaboração e Otimização de Processos' },
  { id: 2, shortLabel: 'Perspectiva', title: 'Uma nova perspectiva de atuação' },
  { id: 3, shortLabel: 'Atuação', title: 'Da atuação operacional à atuação estratégica' },
  { id: 4, shortLabel: 'Metodologia', title: 'Nossa metodologia de trabalho' },
  { id: 5, shortLabel: 'Compromisso', title: 'O que muda na nossa atuação?' },
  { id: 6, shortLabel: 'Obrigado', title: 'Encerramento' },
] as const;
