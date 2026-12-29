export type PropertyType =
  | 'Casa'
  | 'Apartamento'
  | 'Terreno'
  | 'Imóvel comercial'
  | 'Empreendimento';

export type PurposeType = 'Compra' | 'Aluguel' | 'Investimento';

export type LeadTemperature = 'Quente' | 'Morno' | 'Frio';

export type LeadSource =
  | 'Instagram'
  | 'Facebook'
  | 'Google'
  | 'Site'
  | 'Indicação'
  | 'Portal imobiliário'
  | 'Tráfego pago'
  | 'Outros';

export type TaskPriority = 'Alta' | 'Média' | 'Baixa';

export type TaskStatus = 'Pendente' | 'Em andamento' | 'Concluída' | 'Atrasada';

export type HistoryAction =
  | 'CADASTRO'
  | 'CONTATO'
  | 'ETAPA'
  | 'VISITA'
  | 'PROPOSTA'
  | 'OBSERVACAO'
  | 'TAREFA'
  | 'EDICAO';

export const PROPERTY_TYPES: PropertyType[] = [
  'Casa',
  'Apartamento',
  'Terreno',
  'Imóvel comercial',
  'Empreendimento',
];

export const PURPOSES: PurposeType[] = ['Compra', 'Aluguel', 'Investimento'];

export const TEMPERATURES: LeadTemperature[] = ['Quente', 'Morno', 'Frio'];

export const LEAD_SOURCES: LeadSource[] = [
  'Instagram',
  'Facebook',
  'Google',
  'Site',
  'Indicação',
  'Portal imobiliário',
  'Tráfego pago',
  'Outros',
];

export const TASK_PRIORITIES: TaskPriority[] = ['Alta', 'Média', 'Baixa'];

export const TASK_STATUSES: TaskStatus[] = [
  'Pendente',
  'Em andamento',
  'Concluída',
  'Atrasada',
];

export const DEFAULT_PIPELINE_STAGES: Array<{
  key: string;
  name: string;
  description: string;
  color: string;
  position: number;
}> = [
  {
    key: 'PROSPECCAO',
    name: 'Prospecção',
    description: 'Encontrar compradores e proprietários.',
    color: '#2563EB',
    position: 0,
  },
  {
    key: 'QUALIFICACAO',
    name: 'Qualificação',
    description: 'Entender renda, orçamento, localização, necessidade e prazo.',
    color: '#0284C7',
    position: 1,
  },
  {
    key: 'APRESENTACAO',
    name: 'Apresentação',
    description: 'Enviar imóveis compatíveis com o perfil.',
    color: '#4F46E5',
    position: 2,
  },
  {
    key: 'VISITA',
    name: 'Visita',
    description: 'Agendar e apresentar o imóvel.',
    color: '#7C3AED',
    position: 3,
  },
  {
    key: 'PROPOSTA',
    name: 'Proposta',
    description: 'Negociar condições com comprador e proprietário.',
    color: '#D97706',
    position: 4,
  },
  {
    key: 'FECHAMENTO',
    name: 'Fechamento',
    description: 'Documentação, contrato e comissão.',
    color: '#16A34A',
    position: 5,
  },
  {
    key: 'POS_VENDA',
    name: 'Pós-venda',
    description: 'Acompanhar cliente e solicitar indicações.',
    color: '#0D9488',
    position: 6,
  },
];

export const STAGE_DESCRIPTIONS: Record<string, string> = Object.fromEntries(
  DEFAULT_PIPELINE_STAGES.map((s) => [s.key, s.description])
);

export const CLOSED_STAGE_KEYS = ['FECHAMENTO', 'POS_VENDA'];

export const LEGACY_STAGE_MAP: Record<string, string> = {
  NOVO_LEAD: 'PROSPECCAO',
  PRIMEIRO_CONTATO: 'QUALIFICACAO',
  EM_ATENDIMENTO: 'APRESENTACAO',
  VISITA_AGENDADA: 'VISITA',
  VISITA_REALIZADA: 'VISITA',
  PROPOSTA_ENVIADA: 'PROPOSTA',
  EM_NEGOCIACAO: 'PROPOSTA',
  VENDA_FECHADA: 'FECHAMENTO',
  PERDIDO: 'POS_VENDA',
};

export const ACCENT_COLORS = [
  { name: 'Azul Sarmento', hex: '#1D4ED8' },
  { name: 'Azul-marinho', hex: '#0F2B5B' },
  { name: 'Petróleo', hex: '#0F766E' },
  { name: 'Grafite', hex: '#334155' },
  { name: 'Âmbar', hex: '#B45309' },
];

/** Synchronized verbatim with firebase-blueprint.json */
export const MAX_LENGTHS = {
  id: 128,
  name: 140,
  userName: 120,
  email: 180,
  phone: 40,
  photoURL: 500,
  city: 100,
  neighborhood: 100,
  desiredRegion: 160,
  features: 500,
  assignedTo: 120,
  notes: 3000,
  dateStr: 40,
  dueDate: 20,
  dueTime: 10,
  stageKey: 64,
  stageName: 60,
  taskTitle: 160,
  taskDescription: 1500,
  historyDescription: 1000,
  brokerTitle: 100,
} as const;

export const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;
export const HEX_COLOR_PATTERN = /^#[0-9a-fA-F]{6}$/;
export const STAGE_KEY_PATTERN = /^[A-Z0-9_]+$/;

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  photoURL: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface UserSettings {
  userId: string;
  theme: 'light' | 'dark';
  accentColor: string;
  brokerTitle: string;
  defaultFollowUpDays: number;
  overdueAlerts: boolean;
  updatedAt?: Date | null;
}

export interface PipelineStage {
  id: string;
  userId: string;
  key: string;
  name: string;
  color: string;
  position: number;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface Lead {
  id: string;
  userId: string;
  name: string;
  phone: string;
  whatsapp: string;
  email: string;
  city: string;
  neighborhood: string;
  propertyType: PropertyType;
  purpose: PurposeType;
  desiredRegion: string;
  minPrice: number;
  maxPrice: number;
  bedrooms: number;
  parkingSpaces: number;
  features: string;
  temperature: LeadTemperature;
  source: LeadSource;
  stage: string;
  assignedTo: string;
  notes: string;
  nextFollowUpAt: string;
  lastContactAt: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface Task {
  id: string;
  userId: string;
  leadId: string;
  leadName: string;
  title: string;
  description: string;
  dueDate: string;
  dueTime: string;
  priority: TaskPriority;
  status: TaskStatus;
  completedAt: string;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface LeadHistory {
  id: string;
  userId: string;
  leadId: string;
  leadName: string;
  action: HistoryAction;
  description: string;
  previousStage: string;
  newStage: string;
  createdAt?: Date | null;
}

export const ADMIN_EMAIL = 'suportelucassarmento@gmail.com';

export interface AdminRecord {
  userId: string;
  email: string;
  name: string;
  createdAt?: Date | null;
}

export type LeadFormValues = Omit<Lead, 'id' | 'userId' | 'createdAt' | 'updatedAt' | 'lastContactAt'>;

export type TaskFormValues = Omit<Task, 'id' | 'userId' | 'createdAt' | 'updatedAt' | 'completedAt'>;
