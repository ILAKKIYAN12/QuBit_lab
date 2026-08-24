# QuBit Lab

A zero-install, browser-based visualizer for learning single-qubit quantum gates
and the Bloch sphere — built for the **Code for Communities V2.0** Quantum
Computing assignment (23CSC03).

## Problem statement

Quantum computing education is inaccessible to students in under-resourced
communities: there are no labs, no visual intuition tools, and existing
simulators (Qiskit, IBM Quantum Composer) require installation, accounts, and
programming knowledge — a real barrier for beginners trying to understand
qubits, superposition, and gates.

## Solution

QuBit Lab runs entirely in the browser, with no login and no install. Anyone
with a phone can:

- Apply single-qubit gates (H, X, Y, Z, S, T) with one tap
- Watch the state vector rotate live on an animated Bloch sphere
- See measurement probabilities update instantly as bar charts
- Read a one-line, plain-English explanation of what each gate just did
- Follow a faint "trail" showing where the qubit's state has been

## Tech stack

- React 19 + Vite
- Tailwind CSS
- Hand-written complex-number / 2×2 matrix math (no external quantum library)
- Deployed as a static site (Vercel)

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Deploy

### Push to GitHub

```bash
git init
git add .
git commit -m "QuBit Lab: quantum gate visualizer"
git branch -M main
git remote add origin https://github.com/<your-username>/qubit-lab.git
git push -u origin main
```

### Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repo.
2. Framework preset: **Vite** (auto-detected).
3. Build command: `npm run build` · Output directory: `dist` (both auto-filled).
4. Click **Deploy** — you'll get a live URL in under a minute.

## Project structure

```
src/
  lib/quantum.js        complex numbers, gate matrices, Bloch conversion
  lib/explanations.js    plain-English text for each gate
  components/            BlochSphere, GateButton, ProbabilityBars, HistoryLog, StateReadout
  App.jsx                wires state + UI together
```
