import type { ServiceItem } from '@/types/store';

export const SERVICES: ServiceItem[] = [
  {
    id: 'racks-abnt',
    title: 'Organização de Racks Padrão ABNT',
    tag: 'Padrão ABNT / TIA',
    description:
      'Reestruturação completa de racks de parede e piso: desembaraço, crimpagem padronizada, patch cords sob medida, identificação anilhada e fluxo térmico otimizado.',
    highlights: [
      'Etiquetagem e mapeamento de portas',
      'Instalação de réguas e guias de cabos',
    ],
    accent: 'amber',
  },
  {
    id: 'fibra-optica',
    title: 'Fusão e Certificação de Fibra Óptica',
    tag: 'OTDR & Fusão',
    description:
      'Lançamento de fibra monomodo/multimodo, fusão óptica de baixa atenuação, montagem de DIO (Distribuidor Interno Óptico), conectorização e testes de certificação.',
    highlights: [
      'Reparo de rompimentos emergenciais',
      'Interligação de galpões e andares',
    ],
    accent: 'emerald',
  },
  {
    id: 'cabeamento-cat6',
    title: 'Cabeamento Estruturado Cat6 / Cat6A',
    tag: 'Cat6 / Cat6A',
    description:
      'Passagem de cabos em eletrodutos, eletrocalhas ou canaletas, instalação de tomadas RJ45 keystone, patch panels e certificação ponto a ponto para alta velocidade.',
    highlights: [
      'Pontos de dados, VoIP e CFTV IP',
      'Mão de obra com ou sem material',
    ],
    accent: 'sky',
  },
  {
    id: 'switches-gerenciaveis',
    title: 'Configuração de Switches Gerenciáveis',
    tag: 'Layer 2 / Layer 3',
    description:
      'Segmentação segura de rede com VLANs (Corporativo, Visitantes, CFTV), Link Aggregation (LACP), QoS para telefonia/sistemas críticos e redundância STP.',
    highlights: [
      'MikroTik, Ubiquiti, Cisco, TP-Link Omada',
      'Documentação completa da topologia',
    ],
    accent: 'purple',
  },
  {
    id: 'manutencao-pcs',
    title: 'Manutenção, Upgrade e Montagem de PCs',
    tag: 'Workstations • Escritório • Gamer',
    description:
      'Montagem profissional com cable management limpo, limpeza preventiva profunda, troca de pasta térmica de alta condutividade, clonagem para SSD NVMe, formatação otimizada e diagnóstico preciso de hardware.',
    highlights: [
      'Contratos para Empresas',
      'Upgrades SSD & RAM',
      'Montagem Sob Encomenda',
    ],
    accent: 'amber',
    featured: true,
  },
];

export const SERVICE_OPTIONS = [
  'Organização de Racks Padrão ABNT',
  'Fusão e Certificação de Fibra Óptica',
  'Cabeamento Estruturado Cat6/Cat6A',
  'Configuração de Switches Gerenciáveis',
  'Manutenção e Montagem de PCs',
  'Projeto Personalizado / Visita Técnica',
];
