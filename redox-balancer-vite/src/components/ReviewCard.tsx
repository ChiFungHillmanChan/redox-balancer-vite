import React from 'react'
import { SessionQuestion } from '@/types'

export default function ReviewCard({ sq }: { sq: SessionQuestion }) {
  const { q, mc, combined } = sq;
  return (
    <div className="card p-4">
      <div className="font-semibold mb-2">Review</div>
      <div className="text-sm text-slate-700">
        <div>Agents: <strong>{q.agentA.label}</strong> + <strong>{q.agentB.label}</strong></div>
        <div>MC answer: {mc.correct ? '✅ Correct' : mc.correct === false ? '❌ Incorrect' : '—'}</div>
        <div className="mt-2">
          Result: {combined?.final ? <code className="bg-slate-100 px-2 py-1 rounded">{combined.final}</code> : 'No reaction'}
        </div>
      </div>
    </div>
  )
}
