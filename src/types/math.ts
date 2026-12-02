export type ChapterId = 'bab-1' | 'bab-2' | 'bab-3' | 'bab-4';

export interface SolutionStep {
  title: string;
  explanation: string;
  math?: string;
  tip?: string;
}

export interface FastTrick {
  id: string;
  name: string;
  tagline: string;
  whenToUse: string;
  formula: string;
  explanation: string;
  pitfall: string;
  miniExample: {
    question: string;
    instantAnswer: string;
  };
}

export interface WorkedExample {
  id: string;
  soalRef: string;
  title: string;
  difficulty: 'Dasar' | 'Menengah' | 'HOTS';
  problem: string;
  given?: string[];
  fastMethod: {
    summary: string;
    estimatedTime: string;
    steps: SolutionStep[];
  };
  regularMethod: {
    summary: string;
    estimatedTime: string;
    steps: SolutionStep[];
  };
  finalAnswer: string;
  keyTakeaway: string;
}

export interface ConceptSection {
  id: string;
  title: string;
  soalRange: string;
  summary: string;
  keyFormulas: {
    label: string;
    formula: string;
    note?: string;
  }[];
  howToApplySteps: string[];
}

export interface ChapterData {
  id: ChapterId;
  number: 1 | 2 | 3 | 4;
  shortTitle: string;
  title: string;
  soalRange: string;
  accentColor: 'blue' | 'teal' | 'amber' | 'rose';
  overview: string;
  learningGoals: string[];
  concepts: ConceptSection[];
  fastTricks: FastTrick[];
  examples: WorkedExample[];
  labTitle: string;
  labDescription: string;
}

export interface QuizQuestion {
  id: number;
  chapterId: ChapterId;
  subtopic: string;
  difficulty: 'Dasar' | 'Menengah' | 'HOTS';
  question: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  fastTrickUsed: string;
  fastSteps: SolutionStep[];
  regularNote: string;
}
