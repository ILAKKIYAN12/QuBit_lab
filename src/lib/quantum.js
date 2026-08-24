// Minimal complex-number + single-qubit gate math.
// State is represented as { a: {re, im}, b: {re, im} } meaning a|0> + b|1>.

export const cx = (re, im = 0) => ({ re, im });

export const cAdd = (u, v) => cx(u.re + v.re, u.im + v.im);
export const cMul = (u, v) => cx(u.re * v.re - u.im * v.im, u.re * v.im + u.im * v.re);
export const cScale = (u, k) => cx(u.re * k, u.im * k);
export const cAbs = (u) => Math.sqrt(u.re * u.re + u.im * u.im);
export const cAngle = (u) => Math.atan2(u.im, u.re);
export const cConj = (u) => cx(u.re, -u.im);

const SQRT1_2 = 1 / Math.sqrt(2);
const I = cx(0, 1);
const NEG_I = cx(0, -1);
const ONE = cx(1, 0);
const ZERO = cx(0, 0);
const NEG_ONE = cx(-1, 0);

// Each gate is a 2x2 complex matrix [[m00, m01], [m10, m11]]
export const GATES = {
  I: { label: "I", name: "Identity", matrix: [[ONE, ZERO], [ZERO, ONE]] },
  H: {
    label: "H",
    name: "Hadamard",
    matrix: [
      [cx(SQRT1_2), cx(SQRT1_2)],
      [cx(SQRT1_2), cx(-SQRT1_2)],
    ],
  },
  X: { label: "X", name: "Pauli-X (bit flip)", matrix: [[ZERO, ONE], [ONE, ZERO]] },
  Y: { label: "Y", name: "Pauli-Y", matrix: [[ZERO, NEG_I], [I, ZERO]] },
  Z: { label: "Z", name: "Pauli-Z (phase flip)", matrix: [[ONE, ZERO], [ZERO, NEG_ONE]] },
  S: { label: "S", name: "Phase (S)", matrix: [[ONE, ZERO], [ZERO, I]] },
  T: {
    label: "T",
    name: "π/8 (T)",
    matrix: [[ONE, ZERO], [ZERO, cx(Math.cos(Math.PI / 4), Math.sin(Math.PI / 4))]],
  },
};

export const ket0 = () => ({ a: cx(1, 0), b: cx(0, 0) });

export function applyGate(state, gateKey) {
  const { matrix } = GATES[gateKey];
  const [[m00, m01], [m10, m11]] = matrix;
  const newA = cAdd(cMul(m00, state.a), cMul(m01, state.b));
  const newB = cAdd(cMul(m10, state.a), cMul(m11, state.b));
  return { a: newA, b: newB };
}

// Probabilities of measuring |0> and |1>
export function probabilities(state) {
  const p0 = cAbs(state.a) ** 2;
  const p1 = cAbs(state.b) ** 2;
  const sum = p0 + p1 || 1;
  return { p0: p0 / sum, p1: p1 / sum };
}

// Convert state to Bloch sphere angles/coordinates.
// Global phase is removed by referencing everything to the phase of `a`.
export function toBloch(state) {
  const r0 = cAbs(state.a);
  const r1 = cAbs(state.b);
  const clampedR0 = Math.min(1, Math.max(0, r0));
  const theta = 2 * Math.acos(clampedR0);
  let phi = 0;
  if (r0 > 1e-9 && r1 > 1e-9) {
    phi = cAngle(state.b) - cAngle(state.a);
  } else if (r1 > 1e-9) {
    phi = cAngle(state.b);
  }
  const x = Math.sin(theta) * Math.cos(phi);
  const y = Math.sin(theta) * Math.sin(phi);
  const z = Math.cos(theta);
  return { theta, phi, x, y, z };
}

export function formatComplex(u, digits = 2) {
  const re = Number(u.re.toFixed(digits));
  const im = Number(u.im.toFixed(digits));
  if (Math.abs(im) < 10 ** -digits) return `${re}`;
  const sign = im >= 0 ? "+" : "-";
  return `${re} ${sign} ${Math.abs(im)}i`;
}
