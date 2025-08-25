import React from 'react'
import StartForm from '@/components/StartForm'
import QuestionHeader from '@/components/QuestionHeader'
import MultipleChoice from '@/components/MultipleChoice'
import FeedbackBanner from '@/components/FeedbackBanner'
import ProgressBar from '@/components/ProgressBar'
import DragPalette from '@/components/DragPalette'
import HalfEquationCard from '@/components/HalfEquationCard'
import CombinePanel from '@/components/CombinePanel'
import ReviewCard from '@/components/ReviewCard'

import { createSession, evaluateMC, initHalfEquations } from '@/state'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { SessionState, MCOption } from '@/types'

export default function App() {
  const [last, setLast] = useLocalStorage<SessionState | null>('redox:last', null);
  const [state, setState] = React.useState<SessionState | null>(last);

  const start = (n: 3 | 5) => {
    const s = createSession(n);
    setState(s);
    setLast(s);
  };

  const curr = state ? state.questions[state.currentIndex] : null;

  const updateState = (patch: Partial<SessionState>) => {
    if (!state) return;
    const next = { ...state, ...patch };
    setState(next);
    setLast(next);
  };

  const onMCSubmit = (choice: MCOption) => {
    if (!state || !curr) return;
    const { correct, feedback } = evaluateMC(curr.q, choice);
    const qs = state.questions.slice();
    qs[state.currentIndex] = {
      ...curr,
      mc: { choice, correct, feedback },
    };

    const reacts = curr.q.pairType === 'OA_RA' && curr.q.bank?.reacts;
    const nextStage = reacts && correct ? 'Balancing' : reacts && !correct ? 'Balancing' : 'Review';

    // Initialize half-equations if reaction proceeds
    if (reacts) {
      const halves = initHalfEquations(curr.q)!;
      qs[state.currentIndex].reduction = halves.reduction;
      qs[state.currentIndex].oxidation = halves.oxidation;
    }

    updateState({ questions: qs, stage: nextStage as any });
  };

  const setHalf = (which: 'reduction' | 'oxidation', half: any) => {
    if (!state || !curr) return;
    const qs = state.questions.slice();
    (qs[state.currentIndex] as any)[which] = half;
    updateState({ questions: qs });
  };

  const goCombine = () => {
    if (!state || !curr) return;
    updateState({ stage: 'CombineSimplify' });
  };

  const onCombined = (finalText: string) => {
    if (!state || !curr) return;
    const qs = state.questions.slice();
    qs[state.currentIndex] = {
      ...curr,
      combined: { final: finalText, done: true },
    };
    updateState({ questions: qs, stage: 'Review' });
  };

  const nextQuestion = () => {
    if (!state) return;
    const nextIndex = state.currentIndex + 1;
    if (nextIndex >= state.totalQuestions) {
      updateState({ stage: 'Done' });
    } else {
      updateState({ currentIndex: nextIndex, stage: 'Question' });
    }
  };

  // Score
  const score = state ? state.questions.filter(q => q.mc.correct).length : 0;

  return (
    <div className="max-w-6xl mx-auto p-4">
      <header className="sticky top-0 z-10 bg-slate-50/80 backdrop-blur border-b border-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-3 py-3">
          <h1 className="text-xl font-semibold">Redox Balancer (Acidic)</h1>
          {state && (
            <div className="flex items-center gap-3 w-full md:w-auto">
              <ProgressBar value={state.currentIndex + (state.stage === 'Review' || state.stage === 'Done' ? 1 : 0)} total={state.totalQuestions} />
              <div className="chip">Score: <span className="ml-1 font-semibold">{score}</span></div>
            </div>
          )}
        </div>
      </header>

      {!state && <StartForm onStart={start} />}

      {state && (
        <main className="mt-4 space-y-4">
          <div className="text-sm text-slate-600">Question {state.currentIndex + 1} of {state.totalQuestions}</div>

          {curr && <QuestionHeader q={curr.q} />}

          {state.stage === 'Question' && curr && (
            <MultipleChoice q={curr.q} onSubmit={onMCSubmit} />
          )}

          {curr && curr.mc.feedback && <FeedbackBanner
            text={curr.mc.feedback}
            kind={curr.mc.correct ? 'ok' : (curr.mc.correct === false ? 'error' : 'info')}
          />}

          {/* If no reaction, jump to Review with "No reaction" */}
          {state.stage === 'Review' && curr && (
            <>
              <ReviewCard sq={curr} />
              <div className="flex gap-2">
                <button className="btn" onClick={nextQuestion}>Next Question</button>
              </div>
            </>
          )}

          {/* Balancing workspace */}
          {(state.stage === 'Balancing' || state.stage === 'CombineSimplify') && curr && (
            <>
              <DragPalette />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {curr.reduction && (
                  <HalfEquationCard half={curr.reduction} setHalf={h => setHalf('reduction', h)} />
                )}
                {curr.oxidation && (
                  <HalfEquationCard half={curr.oxidation} setHalf={h => setHalf('oxidation', h)} />
                )}
              </div>

              {state.stage === 'Balancing' && curr && curr.reduction && curr.oxidation && (
                <div className="flex justify-end">
                  {/* Allow proceed when both halves reach step 3 and are balanced */}
                  <button
                    className="btn btn-primary"
                    onClick={goCombine}
                    disabled={!(
                      curr.reduction.step === 3 && curr.oxidation.step === 3
                    )}
                  >
                    Continue to Combine
                  </button>
                </div>
              )}

              {state.stage === 'CombineSimplify' && curr && curr.reduction && curr.oxidation && (
                <CombinePanel
                  reduction={curr.reduction}
                  oxidation={curr.oxidation}
                  onCombined={onCombined}
                />
              )}
            </>
          )}

          {state.stage === 'Done' && (
            <div className="card p-6">
              <h2 className="text-xl font-semibold mb-2">Set complete</h2>
              <p className="text-slate-700 mb-4">
                MC correct: {score}/{state.totalQuestions}. Thanks for practicing!
              </p>
              <button className="btn btn-primary" onClick={() => start(state.totalQuestions)}>
                Practice again
              </button>
            </div>
          )}
        </main>
      )}

      <footer className="text-center text-xs text-slate-500 mt-10 mb-4">
        Built with React + TypeScript + Tailwind. All logic runs client-side.
      </footer>
    </div>
  )
}
