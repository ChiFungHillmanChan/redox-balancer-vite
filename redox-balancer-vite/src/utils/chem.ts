import { HalfEquation, SideItem } from '@/types'
import { SPECIES } from '@/data/species'

export type Totals = {
  elements: Record<string, number>;
  charge: number;
}

export function multiplySide(side: SideItem[], k: number): SideItem[] {
  return side.map(it => ({ ...it, coeff: it.coeff * k }));
}

export function addItem(side: SideItem[], speciesId: string, delta: number): SideItem[] {
  const idx = side.findIndex(s => s.speciesId === speciesId);
  if (idx === -1) return [...side, { speciesId, coeff: delta }];
  const next = side.slice();
  next[idx] = { ...next[idx], coeff: Math.max(0, next[idx].coeff + delta) };
  return next.filter(x => x.coeff > 0);
}

export function setCoeff(side: SideItem[], speciesId: string, coeff: number): SideItem[] {
  const without = side.filter(s => s.speciesId !== speciesId);
  if (coeff <= 0) return without;
  return [...without, { speciesId, coeff }];
}

export function sumTotals(side: SideItem[]): Totals {
  const totals: Totals = { elements: {}, charge: 0 };
  for (const item of side) {
    const sp = SPECIES[item.speciesId];
    if (!sp) continue;
    totals.charge += sp.charge * item.coeff;
    for (const [el, count] of Object.entries(sp.elementCounts)) {
      totals.elements[el] = (totals.elements[el] || 0) + count * item.coeff;
    }
  }
  return totals;
}

export function diffTotals(left: SideItem[], right: SideItem[]) {
  const L = sumTotals(left);
  const R = sumTotals(right);
  const allEls = new Set([...Object.keys(L.elements), ...Object.keys(R.elements)]);
  const diff: Record<string, number> = {};
  for (const el of allEls) {
    diff[el] = (L.elements[el] || 0) - (R.elements[el] || 0);
  }
  const chargeDelta = L.charge - R.charge;
  return { L, R, diff, chargeDelta };
}

export function isBalancedNonHO(left: SideItem[], right: SideItem[]): boolean {
  const { diff } = diffTotals(left, right);
  for (const [el, v] of Object.entries(diff)) {
    if (el === 'H' || el === 'O') continue;
    if (v !== 0) return false;
  }
  return true;
}

export function isBalancedHO(left: SideItem[], right: SideItem[]): boolean {
  const { diff } = diffTotals(left, right);
  return (diff['H'] || 0) === 0 && (diff['O'] || 0) === 0;
}

export function chargeBalanced(left: SideItem[], right: SideItem[]): boolean {
  const { chargeDelta } = diffTotals(left, right);
  return chargeDelta === 0;
}

export function electronsCount(half: HalfEquation): number {
  const side = half.left.concat(half.right);
  const eLeft = half.left.find(s => s.speciesId === 'e-')?.coeff || 0;
  const eRight = half.right.find(s => s.speciesId === 'e-')?.coeff || 0;
  return Math.max(eLeft, eRight);
}

export function combineHalves(
  red: HalfEquation, ox: HalfEquation, kRed: number, kOx: number
) {
  // Multiply halves
  const L: Record<string, number> = {};
  const R: Record<string, number> = {};

  const add = (acc: Record<string, number>, side: SideItem[]) => {
    for (const it of side) {
      acc[it.speciesId] = (acc[it.speciesId] || 0) + it.coeff;
    }
  };

  add(L, multiplySide(red.left, kRed));
  add(R, multiplySide(red.right, kRed));
  add(L, multiplySide(ox.left, kOx));
  add(R, multiplySide(ox.right, kOx));

  // Cancel electrons
  const eL = L['e-'] || 0;
  const eR = R['e-'] || 0;
  const eCancel = Math.min(eL, eR);
  if (eCancel > 0) {
    L['e-'] = eL - eCancel;
    R['e-'] = eR - eCancel;
    if (L['e-'] === 0) delete L['e-'];
    if (R['e-'] === 0) delete R['e-'];
  }

  // Optional simplification: cancel H+ and H2O
  const cancelCommon = (sp: string) => {
    const leftAmt = L[sp] || 0;
    const rightAmt = R[sp] || 0;
    const m = Math.min(leftAmt, rightAmt);
    if (m > 0) {
      L[sp] = leftAmt - m;
      R[sp] = rightAmt - m;
      if (L[sp] === 0) delete L[sp];
      if (R[sp] === 0) delete R[sp];
    }
  };
  cancelCommon('H+');
  cancelCommon('H2O');

  const toSideArr = (rec: Record<string, number>): SideItem[] =>
    Object.entries(rec).filter(([, c]) => c > 0).map(([speciesId, coeff]) => ({ speciesId, coeff }));

  const leftArr = toSideArr(L);
  const rightArr = toSideArr(R);

  // Format equation string
  const fmt = (arr: SideItem[]) =>
    arr.map(x => `${x.coeff > 1 ? x.coeff + ' ' : ''}${SPECIES[x.speciesId]?.formula || x.speciesId}`).join(' + ') || '∅';

  return {
    left: leftArr,
    right: rightArr,
    text: `${fmt(leftArr)} → ${fmt(rightArr)}`,
  };
}

export function lcm(a: number, b: number) {
  const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
  return (a * b) / gcd(a, b);
}
