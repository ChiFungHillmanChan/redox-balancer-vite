import React from 'react'
import { SideItem } from '@/types'
import { diffTotals } from '@/utils/chem'

export default function AtomCounter({ left, right }: { left: SideItem[]; right: SideItem[] }) {
  const { diff, chargeDelta } = diffTotals(left, right);
  const entries = Object.entries(diff).sort((a,b) => a[0].localeCompare(b[0]));
  return (
    <div className="flex flex-wrap gap-2 text-xs">
      {entries.map(([el, delta]) => (
        <span key={el} className={`pill ${delta === 0 ? 'pill-ok' : delta > 0 ? 'pill-warn' : 'pill-bad'}`}>
          {el}: {delta === 0 ? '✓' : delta > 0 ? `+${delta}` : `${delta}`}
        </span>
      ))}
      <span className={`pill ${chargeDelta === 0 ? 'pill-ok' : chargeDelta > 0 ? 'pill-warn' : 'pill-bad'}`}>
        Charge: {chargeDelta === 0 ? '✓' : (chargeDelta > 0 ? `+${chargeDelta}` : `${chargeDelta}`)}
      </span>
    </div>
  )
}
