import React from 'react'
import { MCOption, Question } from '@/types'
import { mcOptionsFor } from '@/state'

export default function MultipleChoice({
  q, onSubmit,
}: {
  q: Question;
  onSubmit: (choice: MCOption) => void;
}) {
  const [choice, setChoice] = React.useState<MCOption | null>(null);
  const options = mcOptionsFor(q);

  return (
    <div className="card p-4">
      <h3 className="font-semibold mb-3">Do these reagents react?</h3>
      <div role="radiogroup" aria-label="Multiple choice" className="space-y-3">
        {options.map(opt => (
          <label key={opt.key} className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="mc"
              value={opt.key}
              onChange={() => setChoice(opt.key as MCOption)}
              aria-label={opt.label}
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
      <div className="mt-4">
        <button
          className="btn btn-primary"
          onClick={() => choice && onSubmit(choice)}
          disabled={!choice}
          aria-live="polite"
        >
          Submit answer
        </button>
      </div>
    </div>
  )
}
