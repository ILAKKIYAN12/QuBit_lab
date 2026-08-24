export const EXPLANATIONS = {
  I: "Identity does nothing — the qubit stays exactly where it was. Useful as a baseline.",
  H: "Hadamard pushes the qubit onto the equator: from a definite 0 or 1, it creates a 50/50 superposition of both.",
  X: "Pauli-X is the quantum bit-flip. It swaps the |0⟩ and |1⟩ amplitudes — like a classical NOT gate.",
  Y: "Pauli-Y flips the qubit and rotates its phase by 90°. It mixes amplitude and phase changes together.",
  Z: "Pauli-Z leaves |0⟩ untouched but flips the sign of |1⟩ — a pure phase flip, invisible if you only measure once.",
  S: "The S (phase) gate adds a quarter-turn of phase to |1⟩, rotating the state around the equator without changing measurement odds.",
  T: "The T gate adds a smaller, one-eighth-turn phase to |1⟩ — a fine-grained rotation often used to build other gates.",
};

export const WELCOME =
  "Start at |0⟩ — a definite, classical-looking state. Apply gates below and watch the arrow move across the sphere.";
