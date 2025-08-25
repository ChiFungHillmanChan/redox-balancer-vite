import { Species } from '@/types'

export const SPECIES: Record<string, Species> = {
  'MnO4-': { id: 'MnO4-', formula: 'MnO4⁻', charge: -1, elementCounts: { Mn: 1, O: 4 } },
  'Mn2+': { id: 'Mn2+', formula: 'Mn²⁺', charge: +2, elementCounts: { Mn: 1 } },

  'Cr2O7^2-': { id: 'Cr2O7^2-', formula: 'Cr₂O₇²⁻', charge: -2, elementCounts: { Cr: 2, O: 7 } },
  'Cr3+': { id: 'Cr3+', formula: 'Cr³⁺', charge: +3, elementCounts: { Cr: 1 } },

  'NO': { id: 'NO', formula: 'NO', charge: 0, elementCounts: { N: 1, O: 1 } },
  'NO2': { id: 'NO2', formula: 'NO₂', charge: 0, elementCounts: { N: 1, O: 2 } },
  'NO3-': { id: 'NO3-', formula: 'NO₃⁻', charge: -1, elementCounts: { N: 1, O: 3 } },

  'SO2': { id: 'SO2', formula: 'SO₂', charge: 0, elementCounts: { S: 1, O: 2 } },
  'SO4^2-': { id: 'SO4^2-', formula: 'SO₄²⁻', charge: -2, elementCounts: { S: 1, O: 4 } },
  'SO3^2-': { id: 'SO3^2-', formula: 'SO₃²⁻', charge: -2, elementCounts: { S: 1, O: 3 } },

  'O2': { id: 'O2', formula: 'O₂', charge: 0, elementCounts: { O: 2 } },
  'H2O': { id: 'H2O', formula: 'H₂O', charge: 0, elementCounts: { H: 2, O: 1 } },
  'H+': { id: 'H+', formula: 'H⁺', charge: +1, elementCounts: { H: 1 } },

  'Cl2': { id: 'Cl2', formula: 'Cl₂', charge: 0, elementCounts: { Cl: 2 } },
  'Cl-': { id: 'Cl-', formula: 'Cl⁻', charge: -1, elementCounts: { Cl: 1 } },

  'Br2': { id: 'Br2', formula: 'Br₂', charge: 0, elementCounts: { Br: 2 } },
  'Br-': { id: 'Br-', formula: 'Br⁻', charge: -1, elementCounts: { Br: 1 } },

  'Ag+': { id: 'Ag+', formula: 'Ag⁺', charge: +1, elementCounts: { Ag: 1 } },
  'Ag(s)': { id: 'Ag(s)', formula: 'Ag(s)', charge: 0, elementCounts: { Ag: 1 } },

  'Cu^2+': { id: 'Cu^2+', formula: 'Cu²⁺', charge: +2, elementCounts: { Cu: 1 } },
  'Cu(s)': { id: 'Cu(s)', formula: 'Cu(s)', charge: 0, elementCounts: { Cu: 1 } },

  'Fe3+': { id: 'Fe3+', formula: 'Fe³⁺', charge: +3, elementCounts: { Fe: 1 } },
  'Fe2+': { id: 'Fe2+', formula: 'Fe²⁺', charge: +2, elementCounts: { Fe: 1 } },

  'Mg': { id: 'Mg', formula: 'Mg', charge: 0, elementCounts: { Mg: 1 } },
  'Mg^2+': { id: 'Mg^2+', formula: 'Mg²⁺', charge: +2, elementCounts: { Mg: 1 } },

  'Zn': { id: 'Zn', formula: 'Zn', charge: 0, elementCounts: { Zn: 1 } },
  'Zn^2+': { id: 'Zn^2+', formula: 'Zn²⁺', charge: +2, elementCounts: { Zn: 1 } },

  'I-': { id: 'I-', formula: 'I⁻', charge: -1, elementCounts: { I: 1 } },
  'I2': { id: 'I2', formula: 'I₂', charge: 0, elementCounts: { I: 2 } },

  'e-': { id: 'e-', formula: 'e⁻', charge: -1, elementCounts: {} },
} satisfies Record<string, Species>;
