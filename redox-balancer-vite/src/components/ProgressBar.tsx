import React from 'react'

export default function ProgressBar({ value, total }: { value: number; total: number }) {
  const pct = Math.round((value / total) * 100);
  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-sm text-slate-600 mb-1">
        <span>Progress</span>
        <span>{value}/{total}</span>
      </div>
      <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
        <div className="h-full bg-indigo-600" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
