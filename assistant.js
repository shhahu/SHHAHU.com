import { parseFormula, pHFromConcentration } from './chemistry';

const COMMON_BALANCES = {
  'ch4+o2': 'CH4 + 2 O2 → CO2 + 2 H2O',
  'h2+o2': '2 H2 + O2 → 2 H2O',
  'n2+h2': 'N2 + 3 H2 → 2 NH3',
  'na+cl2': '2 Na + Cl2 → 2 NaCl',
  'fe+o2': '4 Fe + 3 O2 → 2 Fe2O3',
  'c3h8+o2': 'C3H8 + 5 O2 → 3 CO2 + 4 H2O',
  'caco3': 'CaCO3 → CaO + CO2 (thermal decomposition)',
  'hcl+naoh': 'HCl + NaOH → NaCl + H2O',
};

function tryMolarMass(text) {
  const match = text.match(/molar mass (?:of )?([A-Za-z0-9()]+)/i);
  if (!match) return null;
  try {
    const { molarMass } = parseFormula(match[1]);
    return `The molar mass of ${match[1]} is ${molarMass.toFixed(3)} g/mol.`;
  } catch {
    return null;
  }
}

function tryBalance(text) {
  const lower = text.toLowerCase().replace(/\s+/g, '');
  for (const key in COMMON_BALANCES) {
    if (lower.includes(key)) return `Balanced equation: ${COMMON_BALANCES[key]}`;
  }
  return null;
}

function tryPh(text) {
  const match = text.match(/ph of ([\d.]+)\s*m/i);
  if (!match) return null;
  const c = parseFloat(match[1]);
  const pH = pHFromConcentration({ concentration: c, isBase: /naoh|koh|base/i.test(text) });
  return `pH ≈ ${pH.toFixed(2)} for a ${c} M solution.`;
}

export function respond(message) {
  const handlers = [tryBalance, tryMolarMass, tryPh];
  for (const h of handlers) {
    const result = h(message);
    if (result) return result;
  }

  return (
    "I can help with balancing common equations, molar mass (try \"molar mass of C6H12O6\"), " +
    'and pH (try "pH of 0.01M HCl"). For anything else, connect an API key in .env.local to ' +
    'enable full model responses — see app/api/chat/route.js.'
  );
}
