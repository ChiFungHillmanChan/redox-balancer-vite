export type AgentType = 'OA' | 'RA';

export type Agent = {
  id: string;
  label: string;
  type: AgentType;
};

export type Species = {
  id: string;              // same as key
  formula: string;         // display string
  charge: number;          // integer
  elementCounts: Record<string, number>; // e.g., { Mn:1, O:4 }
};

export type SideItem = { speciesId: string; coeff: number };

export type HalfEquation = {
  left: SideItem[];
  right: SideItem[];
  step: 1 | 2 | 3;
  role: 'reduction' | 'oxidation';
};

export type ReactionBankEntry = {
  oa: string;  // Agent.id
  ra: string;  // Agent.id
  reacts: boolean;
  reductionProducts: string[]; // speciesIds on product side for OA half
  oxidationProducts: string[]; // speciesIds on product side for RA half
  canonicalReduction?: HalfEquation;
  canonicalOxidation?: HalfEquation;
};

export type Question = {
  index: number;
  agentA: Agent;
  agentB: Agent;
  pairType: 'OA_RA' | 'OA_OA' | 'RA_RA';
  bank?: ReactionBankEntry; // present if OA_RA
};

export type AppStage =
  | 'Start'
  | 'Question'
  | 'MC_Products'
  | 'Balancing'
  | 'CombineSimplify'
  | 'Review'
  | 'Done';

export type MCOption = 'both' | 'oaOnly' | 'raOnly' | 'none';

export type MCResult = {
  choice: MCOption | null;
  correct: boolean | null;
  feedback: string;
};

export type SessionQuestion = {
  q: Question;
  mc: MCResult;
  // Saved half-equations state; undefined if no reaction
  reduction?: HalfEquation;
  oxidation?: HalfEquation;
  combined?: {
    preview?: string;
    final?: string;
    done: boolean;
  };
};

export type SessionState = {
  totalQuestions: 3 | 5;
  currentIndex: number;
  stage: AppStage;
  questions: SessionQuestion[];
  // Accessibility feedback
  liveMessage?: string;
};
