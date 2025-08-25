import React from 'react'

export default function FeedbackBanner({ text, kind = 'info' }: { text: string; kind?: 'info' | 'ok' | 'error' }) {
  const styles = kind === 'ok'
    ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
    : kind === 'error'
      ? 'bg-rose-50 text-rose-900 border-rose-200'
      : 'bg-sky-50 text-sky-900 border-sky-200';
  return (
    <div className={`card border ${styles} p-3`} aria-live="polite">
      {text}
    </div>
  )
}
