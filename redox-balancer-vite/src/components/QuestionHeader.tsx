import React from 'react'
import { Agent, Question } from '@/types'

export default function QuestionHeader({ q }: { q: Question }) {
  const aTag = q.agentA.type === 'OA' ? 'OA' : 'RA';
  const bTag = q.agentB.type === 'OA' ? 'OA' : 'RA';
  return (
    <div className="card p-4">
      <div className="flex flex-wrap items-center gap-3 text-lg">
        <span className="chip">{q.agentA.label} <span className="text-xs bg-slate-200 rounded px-2 py-0.5 ml-1">{aTag}</span></span>
        <span className="font-medium">+</span>
        <span className="chip">{q.agentB.label} <span className="text-xs bg-slate-200 rounded px-2 py-0.5 ml-1">{bTag}</span></span>
      </div>
      <div className="text-sm text-slate-600 mt-2">
        Pair type: <strong>{q.pairType.replace('_', '/')}</strong>
      </div>
    </div>
  )
}
