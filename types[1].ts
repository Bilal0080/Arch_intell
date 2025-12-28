
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  PILLARS = 'PILLARS',
  ARCHITECT = 'ARCHITECT',
  JOURNEY = 'JOURNEY',
  BLUEPRINTS = 'BLUEPRINTS',
  TODO_HUB = 'TODO_HUB'
}

export interface Pillar {
  id: number;
  title: string;
  description: string;
  icon: string;
  details: string[];
}

export interface JourneyStep {
  stage: string;
  title: string;
  description: string;
  tech: string[];
  status: 'completed' | 'current' | 'upcoming';
}

export interface SpecResponse {
  architectureTitle: string;
  constitution: string;
  organizedSpecs: {
    config: string; // .spec-kit/config.yaml
    overview: string; // specs/overview.md
    architecture: string; // specs/architecture.md
    features: Record<string, string>; // specs/features/*.md
    api: Record<string, string>; // specs/api/*.md
    database: string; // specs/database/schema.md
    ui: Record<string, string>; // specs/ui/*.md
    claudeRoot: string; // CLAUDE.md (root)
  };
  blueprint: string;
  pillarsApplied: string[];
  cloudNativeStrategy: string;
  infrastructureCode?: string;
}

export interface TechBlueprint {
  id: string;
  name: string;
  description: string;
  stack: string[];
  manifestExample: string;
}

export interface TodoItem {
  id: string;
  task: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  tags?: string[];
  dueDate?: string;
  isRecurring?: boolean;
}
