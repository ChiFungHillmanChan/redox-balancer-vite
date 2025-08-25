import React from 'react'
import { HalfEquation } from '@/types'
import { electronsCount, lcm, combineHalves } from '@/utils/chem'
import { SPECIES } from '@/data/species'

export default function CombinePanel({
  reduction, oxidation,
  onCombined,
}: {
  reduction: HalfEquation;
  oxidation: HalfEquation;
  onCombined: (finalText: string) => void;
}) {
  const eRed = electronsCount(reduction);
  const eOx = electronsCount(oxidation);
  const suggested = eRed && eOx ? lcm(eRed, eOx) : 0;
  const kRed0 = suggested && eRed ? suggested / eRed : 1;
  const kOx0 = suggested && eOx ? suggested / eOx : 1;
  const [kRed, setKRed] = React.useState<number>(kRed0 || 1);
  const [kOx, setKOx] = React.useState<number>(kOx0 || 1);

  const canCombine = eRed * kRed === eOx * kOx && eRed > 0 && eOx > 0;

  const preview = canCombine
    ? combineHalves(reduction, oxidation, kRed, kOx)
    : null;

  return (
    <div className="card p-4">
      <div className="font-semibold mb-3">Combine &amp; Simplify</div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="p-3 rounded-lg border">
          <div className="text-sm font-medium mb-2">Reduction half</div>
          <div className="text-sm text-slate-700">
            e⁻ = <strong>{eRed || 0}</strong>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <button className="btn" onClick={() => setKRed(Math.max(1, kRed - 1))}>−</button>
            <div className="text-sm">× {kRed}</div>
            <button className="btn" onClick={() => setKRed(kRed + 1)}>+</button>
          </div>
        </div>
        <div className="p-3 rounded-lg border">
          <div className="text-sm font-medium mb-2">Oxidation half</div>
          <div className="text-sm text-slate-700">
            e⁻ = <strong>{eOx || 0}</strong>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <button className="btn" onClick={() => setKOx(Math.max(1, kOx - 1))}>−</button>
            <div className="text-sm">× {kOx}</div>
            <button className="btn" onClick={() => setKOx(kOx + 1)}>+</button>
          </div>
        </div>
        <div className="p-3 rounded-lg border">
          <div className="text-sm font-medium mb-2">Preview</div>
          {preview ? (
            <div className="text-sm">
              <div className="mb-2">{preview.text}</div>
              <div className="text-xs text-slate-500">Electrons and common H⁺/H₂O are canceled automatically.</div>
            </div>
          ) : (
            <div className="text-slate-500 text-sm">Equalize electrons using the multipliers to see the combined equation.</div>
          )}
        </div>
      </div>

      <div className="mt-3">
        <button
          className="btn btn-primary"
          onClick={() => preview && onCombined(preview.text)}
          disabled={!preview}
        >
          Apply simplification &amp; finish
        </button>
      </div>
    </div>
  )
}
