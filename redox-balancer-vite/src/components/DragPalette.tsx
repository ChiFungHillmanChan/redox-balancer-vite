import React from 'react'

const TOKENS = [
  { id: 'H2O', label: 'H₂O' },
  { id: 'H+', label: 'H⁺' },
  { id: 'e-', label: 'e⁻' },
] as const;

export default function DragPalette() {
  return (
    <div className="card p-3">
      <div className="text-sm font-medium mb-2">Drag tokens (or use buttons):</div>
      <div className="flex gap-2">
        {TOKENS.map(t => (
          <div
            key={t.id}
            draggable
            onDragStart={(e) => e.dataTransfer.setData('text/plain', t.id)}
            className="chip select-none"
            role="button"
            aria-label={`Drag ${t.label}`}
            title="Drag to a side"
          >
            {t.label}
          </div>
        ))}
      </div>
    </div>
  )
}
