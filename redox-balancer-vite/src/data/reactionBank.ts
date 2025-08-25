import { ReactionBankEntry } from '@/types'

// Mapping OA agent id -> [reactant species id, product species id]
const OA_MAP: Record<string, { reactant: string; product: string }> = {
  permanganate_acid: { reactant: 'MnO4-', product: 'Mn2+' },
  dichromate_acid: { reactant: 'Cr2O7^2-', product: 'Cr3+' },
  dilute_hno3: { reactant: 'NO3-', product: 'NO' },
  concentrated_hno3: { reactant: 'NO3-', product: 'NO2' },
  concentrated_h2so4: { reactant: 'SO4^2-', product: 'SO2' },
  oxygen: { reactant: 'O2', product: 'H2O' },
  chlorine: { reactant: 'Cl2', product: 'Cl-' },
  bromine: { reactant: 'Br2', product: 'Br-' },
  silver_ion: { reactant: 'Ag+', product: 'Ag(s)' },
  cupric_ion: { reactant: 'Cu^2+', product: 'Cu(s)' }, // force 2e- reduction
  ferric_ion: { reactant: 'Fe3+', product: 'Fe2+' },
};

// Mapping RA agent id -> [reactant species id, product species id]
const RA_MAP: Record<string, { reactant: string; product: string }> = {
  magnesium: { reactant: 'Mg', product: 'Mg^2+' },
  zinc: { reactant: 'Zn', product: 'Zn^2+' },
  sulfur_dioxide: { reactant: 'SO2', product: 'SO4^2-' },
  sulfite: { reactant: 'SO3^2-', product: 'SO4^2-' },
  ferrous_ion: { reactant: 'Fe2+', product: 'Fe3+' },
  iodide: { reactant: 'I-', product: 'I2' },
  bromide: { reactant: 'Br-', product: 'Br2' },
};

// Canonical minimal balanced half-reactions in acid.
// These are used for validation hints and to show "target" solutions.
// Note: H+ and H2O and e- only appear in steps 2 and 3 in the UI; users
// balance step-by-step but we keep these for hints.
// Represented as arrays of {speciesId, coeff}.
export const CANONICAL_HALVES = {
  reduction: {
    'MnO4-': {
      left: [{ speciesId: 'MnO4-', coeff: 1 }, { speciesId: 'H+', coeff: 8 }, { speciesId: 'e-', coeff: 5 }],
      right: [{ speciesId: 'Mn2+', coeff: 1 }, { speciesId: 'H2O', coeff: 4 }],
    },
    'Cr2O7^2-': {
      left: [{ speciesId: 'Cr2O7^2-', coeff: 1 }, { speciesId: 'H+', coeff: 14 }, { speciesId: 'e-', coeff: 6 }],
      right: [{ speciesId: 'Cr3+', coeff: 2 }, { speciesId: 'H2O', coeff: 7 }],
    },
    'NO3- -> NO': {
      left: [{ speciesId: 'NO3-', coeff: 1 }, { speciesId: 'H+', coeff: 4 }, { speciesId: 'e-', coeff: 3 }],
      right: [{ speciesId: 'NO', coeff: 1 }, { speciesId: 'H2O', coeff: 2 }],
    },
    'NO3- -> NO2': {
      left: [{ speciesId: 'NO3-', coeff: 1 }, { speciesId: 'H+', coeff: 2 }, { speciesId: 'e-', coeff: 1 }],
      right: [{ speciesId: 'NO2', coeff: 1 }, { speciesId: 'H2O', coeff: 1 }],
    },
    'SO4^2- -> SO2': {
      left: [{ speciesId: 'SO4^2-', coeff: 1 }, { speciesId: 'H+', coeff: 4 }, { speciesId: 'e-', coeff: 2 }],
      right: [{ speciesId: 'SO2', coeff: 1 }, { speciesId: 'H2O', coeff: 2 }],
    },
    'O2': {
      left: [{ speciesId: 'O2', coeff: 1 }, { speciesId: 'H+', coeff: 4 }, { speciesId: 'e-', coeff: 4 }],
      right: [{ speciesId: 'H2O', coeff: 2 }],
    },
    'Cl2': {
      left: [{ speciesId: 'Cl2', coeff: 1 }, { speciesId: 'e-', coeff: 2 }],
      right: [{ speciesId: 'Cl-', coeff: 2 }],
    },
    'Br2': {
      left: [{ speciesId: 'Br2', coeff: 1 }, { speciesId: 'e-', coeff: 2 }],
      right: [{ speciesId: 'Br-', coeff: 2 }],
    },
    'Ag+': {
      left: [{ speciesId: 'Ag+', coeff: 1 }, { speciesId: 'e-', coeff: 1 }],
      right: [{ speciesId: 'Ag(s)', coeff: 1 }],
    },
    'Cu^2+': {
      left: [{ speciesId: 'Cu^2+', coeff: 1 }, { speciesId: 'e-', coeff: 2 }],
      right: [{ speciesId: 'Cu(s)', coeff: 1 }],
    },
    'Fe3+': {
      left: [{ speciesId: 'Fe3+', coeff: 1 }, { speciesId: 'e-', coeff: 1 }],
      right: [{ speciesId: 'Fe2+', coeff: 1 }],
    },
  },
  oxidation: {
    'Mg': {
      left: [{ speciesId: 'Mg', coeff: 1 }],
      right: [{ speciesId: 'Mg^2+', coeff: 1 }, { speciesId: 'e-', coeff: 2 }],
    },
    'Zn': {
      left: [{ speciesId: 'Zn', coeff: 1 }],
      right: [{ speciesId: 'Zn^2+', coeff: 1 }, { speciesId: 'e-', coeff: 2 }],
    },
    'SO2': {
      left: [{ speciesId: 'SO2', coeff: 1 }, { speciesId: 'H2O', coeff: 2 }],
      right: [{ speciesId: 'SO4^2-', coeff: 1 }, { speciesId: 'H+', coeff: 4 }, { speciesId: 'e-', coeff: 2 }],
    },
    'SO3^2-': {
      left: [{ speciesId: 'SO3^2-', coeff: 1 }, { speciesId: 'H2O', coeff: 1 }],
      right: [{ speciesId: 'SO4^2-', coeff: 1 }, { speciesId: 'H+', coeff: 2 }, { speciesId: 'e-', coeff: 2 }],
    },
    'Fe2+': {
      left: [{ speciesId: 'Fe2+', coeff: 1 }],
      right: [{ speciesId: 'Fe3+', coeff: 1 }, { speciesId: 'e-', coeff: 1 }],
    },
    'I-': {
      left: [{ speciesId: 'I-', coeff: 2 }],
      right: [{ speciesId: 'I2', coeff: 1 }, { speciesId: 'e-', coeff: 2 }],
    },
    'Br-': {
      left: [{ speciesId: 'Br-', coeff: 2 }],
      right: [{ speciesId: 'Br2', coeff: 1 }, { speciesId: 'e-', coeff: 2 }],
    },
  },
} as const;

export const REACTION_BANK: ReactionBankEntry[] = (() => {
  const oaIds = Object.keys(OA_MAP);
  const raIds = Object.keys(RA_MAP);
  const bank: ReactionBankEntry[] = [];

  for (const oa of oaIds) {
    for (const ra of raIds) {
      const oaReactant = OA_MAP[oa].reactant;
      const oaProduct = OA_MAP[oa].product;
      const raReactant = RA_MAP[ra].reactant;
      const raProduct = RA_MAP[ra].product;

      // In this seed, we allow all OA–RA pairs to react in acidic medium.
      // Teachers can customize this table to disable any combos if desired.
      const reacts = true;

      const canonicalReductionKey =
        oa === 'dilute_hno3' ? 'NO3- -> NO' :
        oa === 'concentrated_hno3' ? 'NO3- -> NO2' :
        oa === 'concentrated_h2so4' ? 'SO4^2- -> SO2' :
        oaReactant;

      const canonicalReduction = (CANONICAL_HALVES.reduction as any)[canonicalReductionKey];
      const canonicalOxidation = (CANONICAL_HALVES.oxidation as any)[raReactant];

      bank.push({
        oa,
        ra,
        reacts,
        reductionProducts: [oaProduct],
        oxidationProducts: [raProduct],
        canonicalReduction: canonicalReduction ? {
          left: canonicalReduction.left.map((x: any) => ({ ...x })),
          right: canonicalReduction.right.map((x: any) => ({ ...x })),
          step: 3,
          role: 'reduction',
        } : undefined,
        canonicalOxidation: canonicalOxidation ? {
          left: canonicalOxidation.left.map((x: any) => ({ ...x })),
          right: canonicalOxidation.right.map((x: any) => ({ ...x })),
          step: 3,
          role: 'oxidation',
        } : undefined,
      });
    }
  }
  return bank;
})();
