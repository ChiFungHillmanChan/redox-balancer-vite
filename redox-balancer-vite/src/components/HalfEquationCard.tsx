import React from 'react'
import { HalfEquation, SideItem } from '@/types'
import { SPECIES } from '@/data/species'
import AtomCounter from './AtomCounter'
import { addItem, setCoeff, isBalancedNonHO, isBalancedHO, chargeBalanced } from '@/utils/chem'

function SideList({
  items, onDelta, onDropToken, readOnly
}: {
  items: SideItem[];
  onDelta: (speciesId: string, delta: number) => void;
  onDropToken: (speciesId: string) => void;
  readOnly?: boolean;
}) {
  return (
    <div
      className="min-h-[64px] p-3 rounded-lg border border-dashed"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => { e.preventDefault(); const id = e.dataTransfer.getData('text/plain'); onDropToken(id); }}
    >
      {items.length === 0 ? <span className="text-slate-400">∅</span> : (
        <div className="flex flex-wrap gap-2">
          {items.map((it, idx) => (
            <div key={idx} className="chip">
              <button
                className="px-2 text-slate-500"
                onClick={() => onDelta(it.speciesId, -1)}
                disabled={readOnly}
                aria-label={`Decrease coefficient of ${SPECIES[it.speciesId]?.formula}`}
              >−</button>
              <span className="font-mono">{it.coeff > 1 ? it.coeff : ''} {SPECIES[it.speciesId]?.formula || it.speciesId}</span>
              <button
                className="px-2 text-slate-500"
                onClick={() => onDelta(it.speciesId, +1)}
                disabled={readOnly}
                aria-label={`Increase coefficient of ${SPECIES[it.speciesId]?.formula}`}
              >+</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function HalfEquationCard({
  half, setHalf
}: {
  half: HalfEquation;
  setHalf: (h: HalfEquation) => void;
}) {
  const [hint, setHint] = React.useState<string>('');

  const allowToken = (id: string) => {
    if (half.step === 2 && (id === 'H2O' || id === 'H+')) return true;
    if (half.step === 3 && id === 'e-') return true;
    return false;
  };

  const onDropLeft = (id: string) => {
    if (!allowToken(id)) return;
    setHalf({ ...half, left: addItem(half.left, id, 1) });
  };
  const onDropRight = (id: string) => {
    if (!allowToken(id)) return;
    setHalf({ ...half, right: addItem(half.right, id, 1) });
  };

  const onDelta = (side: 'left'|'right', id: string, delta: number) => {
    const nextSide = side === 'left' ? addItem(half.left, id, delta) : addItem(half.right, id, delta);
    setHalf({ ...half, [side]: nextSide });
  };

  const stepDone =
    half.step === 1 ? isBalancedNonHO(half.left, half.right)
    : half.step === 2 ? isBalancedHO(half.left, half.right) && isBalancedNonHO(half.left, half.right)
    : chargeBalanced(half.left, half.right) && isBalancedHO(half.left, half.right) && isBalancedNonHO(half.left, half.right);

  const stepHint = () => {
    if (half.step === 1) return "Step 1: O and H are ignored for now. Balance Mn/Cr/Fe/Cl/Br/etc. using coefficients.";
    if (half.step === 2) return "Step 2: Add H₂O to fix oxygen; add H⁺ to fix hydrogen.";
    return half.role === 'reduction'
      ? "Step 3: Match net charges using e⁻. Electrons must be on the left for reduction."
      : "Step 3: Match net charges using e⁻. Electrons must be on the right for oxidation.";
  };

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="font-semibold capitalize">{half.role} half-equation</div>
        <div className="stepper">
          <div className={`step ${half.step === 1 ? 'step-active' : 'step-done'}`}>1</div>
          <div className={`step ${half.step === 2 ? 'step-active' : (half.step > 2 ? 'step-done' : '')}`}>2</div>
          <div className={`step ${half.step === 3 ? 'step-active' : ''}`}>3</div>
        </div>
      </div>

      <AtomCounter left={half.left} right={half.right} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
        <div>
          <div className="text-xs text-slate-500 mb-1">Left (reactants)</div>
          <SideList
            items={half.left}
            onDelta={(id, d) => onDelta('left', id, d)}
            onDropToken={onDropLeft}
            readOnly={false}
          />
        </div>
        <div>
          <div className="text-xs text-slate-500 mb-1">Right (products)</div>
          <SideList
            items={half.right}
            onDelta={(id, d) => onDelta('right', id, d)}
            onDropToken={onDropRight}
            readOnly={false}
          />
        </div>
      </div>

      <div className="flex items-center gap-2 mt-3 text-sm text-slate-600">
        <span className="italic">{stepHint()}</span>
        {!stepDone && <span className="pill pill-warn">Complete this step to continue</span>}
        {stepDone && half.step < 3 && (
          <button
            className="btn btn-primary ml-auto"
            onClick={() => setHalf({ ...half, step: (half.step + 1) as any })}
            aria-label="Go to next step"
          >
            Next step
          </button>
        )}
      </div>

      {half.step === 3 && (
        <div className="mt-2 text-xs text-slate-500">
          Tip: Net charge left must equal net charge right.
        </div>
      )}
    </div>
  )
}
