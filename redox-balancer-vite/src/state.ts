import { ALL_AGENTS, OA, RA } from '@/data/agents'
import { REACTION_BANK } from '@/data/reactionBank'
import { SessionState, SessionQuestion, Question, Agent, MCOption, HalfEquation, SideItem } from '@/types'
import { sample, shuffle } from '@/utils/random'

function pickTwoAgents(): [Agent, Agent] {
  let a = sample(ALL_AGENTS), b = sample(ALL_AGENTS);
  while (b.id === a.id) b = sample(ALL_AGENTS);
  return Math.random() < 0.5 ? [a, b] : [b, a];
}

function classifyPair(a: Agent, b: Agent): Question['pairType'] {
  if (a.type === 'OA' && b.type === 'RA') return 'OA_RA';
  if (a.type === 'RA' && b.type === 'OA') return 'OA_RA';
  if (a.type === 'OA' && b.type === 'OA') return 'OA_OA';
  return 'RA_RA';
}

function findBankEntry(oa: string, ra: string) {
  return REACTION_BANK.find(e => e.oa === oa && e.ra === ra);
}

export function createQuestion(index: number): Question {
  const [A, B] = pickTwoAgents();
  const pairType = classifyPair(A, B);
  let bank: any = undefined;
  if (pairType === 'OA_RA') {
    const oa = A.type === 'OA' ? A : B;
    const ra = A.type === 'RA' ? A : B;
    bank = findBankEntry(oa.id, ra.id);
  }
  return { index, agentA: A, agentB: B, pairType, bank };
}

export function createSession(totalQuestions: 3 | 5): SessionState {
  const questions: SessionQuestion[] = [];
  for (let i = 0; i < totalQuestions; i++) {
    const q = createQuestion(i);
    questions.push({
      q,
      mc: { choice: null, correct: null, feedback: '' },
    });
  }
  return {
    totalQuestions,
    currentIndex: 0,
    stage: 'Question',
    questions,
  };
}

export function mcOptionsFor(q: Question) {
  const oa = q.pairType === 'OA_RA' ? (q.agentA.type === 'OA' ? q.agentA : q.agentB) : null;
  const ra = q.pairType === 'OA_RA' ? (q.agentA.type === 'RA' ? q.agentA : q.agentB) : null;

  const base = [
    { key: 'both', label: 'Both reagents reacted' },
    { key: 'oaOnly', label: oa ? `${oa.label} reacted but not ${ra?.label}` : 'Oxidizing agent reacted but not reducing agent' },
    { key: 'raOnly', label: ra ? `${ra.label} reacted but not ${oa?.label}` : 'Reducing agent reacted but not oxidizing agent' },
    { key: 'none', label: 'No reaction' },
  ] as const;
  return base;
}

export function evaluateMC(q: Question, choice: MCOption) {
  if (q.pairType === 'OA_OA' || q.pairType === 'RA_RA') {
    const correct = choice === 'none';
    const feedback = correct
      ? '✅ Correct. OA+OA or RA+RA pairs do not react in this exercise.'
      : '❌ Not quite. OA+OA and RA+RA pairs are treated as no reaction here.';
    return { correct, feedback };
  }
  // OA + RA
  const reacts = !!q.bank?.reacts;
  if (reacts) {
    const correct = choice === 'both';
    const feedback = correct
      ? '✅ Correct. In acid, the oxidizing and reducing agents both change oxidation state.'
      : '❌ Not quite. This pair does react under acidic conditions in our bank.';
    return { correct, feedback };
  } else {
    const correct = choice === 'none';
    const feedback = correct
      ? '✅ Correct. This OA–RA pair is treated as no reaction in our bank.'
      : '❌ Not quite. This OA–RA pair is set as no reaction.';
    return { correct, feedback };
  }
}

export function initHalfEquations(q: Question): { reduction: HalfEquation; oxidation: HalfEquation } | null {
  if (q.pairType !== 'OA_RA' || !q.bank) return null;
  const oa = q.agentA.type === 'OA' ? q.agentA : q.agentB;
  const ra = q.agentA.type === 'RA' ? q.agentA : q.agentB;

  // OA half: reactant is OA's oxidizing species, product is reduction product
  const red: HalfEquation = {
    left: [{ speciesId: (q.bank.canonicalReduction?.left[0].speciesId) || '??', coeff: 1 }],
    right: q.bank.reductionProducts.map(sp => ({ speciesId: sp, coeff: 1 })),
    step: 1,
    role: 'reduction',
  };

  // RA half
  const ox: HalfEquation = {
    left: [{ speciesId: (q.bank.canonicalOxidation?.left[0].speciesId) || '??', coeff: 1 }],
    right: q.bank.oxidationProducts.map(sp => ({ speciesId: sp, coeff: 1 })),
    step: 1,
    role: 'oxidation',
  };

  return { reduction: red, oxidation: ox };
}
