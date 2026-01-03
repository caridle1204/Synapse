export enum RedundancyType {
  DATA_SOURCE = 'Data Source Redundancy',
  CONTEXT = 'Context Redundancy',
  KV_CACHE = 'KV Cache Redundancy',
  PARAMETER = 'Parameter Redundancy',
  COT = 'Chain-of-Thought Redundancy'
}

export interface RefinedKnowledge {
  summary: string;
  keyConcepts: string[];
  actionableInsights: string[];
  redundancyAnalysis: {
    type: RedundancyType;
    description: string;
    savedTokens: number;
  }[];
  metrics: {
    originalTokenCount: number;
    refinedTokenCount: number;
    densityScore: number; // 0 to 100
  };
}

export interface ProcessingStep {
  id: string;
  label: string;
  status: 'idle' | 'active' | 'completed';
  description: string;
}