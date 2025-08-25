import React from 'react'

export default function StartForm({ onStart }: { onStart: (n: 3 | 5) => void }) {
  const [n, setN] = React.useState<3 | 5>(3);
  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 card">
      <h1 className="text-2xl font-semibold mb-2">Redox Half-Equation Practice (Acidic Medium)</h1>
      <p className="text-slate-600 mb-6">Practice balancing redox equations step-by-step using the half-equation method. Acidic conditions only (H⁺, H₂O, e⁻).</p>

      <div className="space-y-3">
        <div className="flex items-center gap-4">
          <span className="font-medium">Number of questions:</span>
          <label className="chip cursor-pointer">
            <input className="mr-2" type="radio" name="n" checked={n === 3} onChange={() => setN(3)} />
            3
          </label>
          <label className="chip cursor-pointer">
            <input className="mr-2" type="radio" name="n" checked={n === 5} onChange={() => setN(5)} />
            5
          </label>
        </div>
        <button onClick={() => onStart(n)} className="btn btn-primary" aria-label="Start practice">
          Start Practice
        </button>
      </div>
    </div>
  )
}
