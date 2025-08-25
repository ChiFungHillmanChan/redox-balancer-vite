import { Agent } from '@/types'

export const OA: Agent[] = [
  { id: 'permanganate_acid', label: 'MnO4⁻/H⁺', type: 'OA' },
  { id: 'dichromate_acid', label: 'Cr2O7²⁻/H⁺', type: 'OA' },
  { id: 'dilute_hno3', label: 'dilute HNO3', type: 'OA' },
  { id: 'concentrated_hno3', label: 'concentrated HNO3', type: 'OA' },
  { id: 'concentrated_h2so4', label: 'concentrated H2SO4', type: 'OA' },
  { id: 'oxygen', label: 'O2', type: 'OA' },
  { id: 'chlorine', label: 'Cl2', type: 'OA' },
  { id: 'bromine', label: 'Br2', type: 'OA' },
  { id: 'silver_ion', label: 'Ag⁺', type: 'OA' },
  { id: 'cupric_ion', label: 'Cu²⁺', type: 'OA' },
  { id: 'ferric_ion', label: 'Fe³⁺', type: 'OA' },
];

export const RA: Agent[] = [
  { id: 'magnesium', label: 'Mg', type: 'RA' },
  { id: 'zinc', label: 'Zn', type: 'RA' },
  { id: 'sulfur_dioxide', label: 'SO2', type: 'RA' },
  { id: 'sulfite', label: 'SO3²⁻', type: 'RA' },
  { id: 'ferrous_ion', label: 'Fe²⁺', type: 'RA' },
  { id: 'iodide', label: 'I⁻', type: 'RA' },
  { id: 'bromide', label: 'Br⁻', type: 'RA' },
];

export const ALL_AGENTS: Agent[] = [...OA, ...RA];
