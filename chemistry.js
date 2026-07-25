// Atomic weights (g/mol) for common elements — enough to cover most
// undergraduate-level formulas used across the calculators and assistant.
export const ATOMIC_WEIGHTS = {
  H: 1.008, He: 4.003, Li: 6.94, Be: 9.012, B: 10.81, C: 12.011, N: 14.007,
  O: 15.999, F: 18.998, Ne: 20.18, Na: 22.99, Mg: 24.305, Al: 26.982,
  Si: 28.085, P: 30.974, S: 32.06, Cl: 35.45, Ar: 39.948, K: 39.098,
  Ca: 40.078, Sc: 44.956, Ti: 47.867, V: 50.942, Cr: 51.996, Mn: 54.938,
  Fe: 55.845, Co: 58.933, Ni: 58.693, Cu: 63.546, Zn: 65.38, Ga: 69.723,
  Ge: 72.63, As: 74.922, Se: 78.971, Br: 79.904, Kr: 83.798, Rb: 85.468,
  Sr: 87.62, Y: 88.906, Zr: 91.224, Ag: 107.868, Cd: 112.414, Sn: 118.71,
  I: 126.904, Ba: 137.327, Au: 196.967, Hg: 200.592, Pb: 207.2, U: 238.029,
};

// Parses simple molecular formulas like "H2O", "C6H12O6", "CuSO4",
// including bracketed groups like "Ca(OH)2".
export function parseFormula(formula) {
  const clean = formula.replace(/\s+/g, '');
  if (!clean) throw new Error('Enter a formula.');

  let i = 0;
  function parseGroup() {
    const counts = {};
    while (i < clean.length) {
      const ch = clean[i];
      if (ch === '(') {
        i++;
        const inner = parseGroup();
        if (clean[i] !== ')') throw new Error('Unmatched parenthesis.');
        i++;
        let numStr = '';
        while (i < clean.length && /[0-9]/.test(clean[i])) numStr += clean[i++];
        const mult = numStr ? parseInt(numStr, 10) : 1;
        for (const el in inner) counts[el] = (counts[el] || 0) + inner[el] * mult;
      } else if (ch === ')') {
        break;
      } else if (/[A-Z]/.test(ch)) {
        let sym = ch;
        i++;
        if (i < clean.length && /[a-z]/.test(clean[i])) {
          sym += clean[i];
          i++;
        }
        if (!(sym in ATOMIC_WEIGHTS)) throw new Error(`Unknown element: ${sym}`);
        let numStr = '';
        while (i < clean.length && /[0-9]/.test(clean[i])) numStr += clean[i++];
        const count = numStr ? parseInt(numStr, 10) : 1;
        counts[sym] = (counts[sym] || 0) + count;
      } else {
        throw new Error(`Unexpected character: ${ch}`);
      }
    }
    return counts;
  }

  const counts = parseGroup();
  let molarMass = 0;
  for (const el in counts) molarMass += ATOMIC_WEIGHTS[el] * counts[el];
  return { counts, molarMass };
}

export function molarity({ massG, molarMassGMol, volumeML }) {
  const moles = massG / molarMassGMol;
  const liters = volumeML / 1000;
  return moles / liters;
}

export function dilution({ c1, v1, c2 }) {
  // C1V1 = C2V2 -> solve for v2
  return (c1 * v1) / c2;
}

export function idealGas({ solveFor, P, V, n, T }) {
  const R = 0.0821; // L·atm / (mol·K)
  switch (solveFor) {
    case 'P': return (n * R * T) / V;
    case 'V': return (n * R * T) / P;
    case 'n': return (P * V) / (R * T);
    case 'T': return (P * V) / (n * R);
    default: throw new Error('Choose a variable to solve for.');
  }
}

export function pHFromConcentration({ concentration, isBase }) {
  const p = -Math.log10(concentration);
  return isBase ? 14 - p : p;
}
