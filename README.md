# Redox Half-Equation Balancer (Acidic Medium)

A single-page web app for chemistry students to practice **balancing redox equations in acidic medium** via the **half-equation method**.
All logic runs client-side — no backend or external chemistry libraries.

Built with:

* **React + TypeScript** (Vite)
* **Tailwind CSS** for modern, responsive styling
* **Custom reducer state machine** to orchestrate app stages
* **LocalStorage** persistence of last session

---

## 📌 Project Prompt (Original Requirements)

> ROLE: You are a senior frontend engineer. Build a single-page web app that lets chemistry students practice balancing redox equations in acidic medium via the half-equation method. The app enforces domain rules and guides users step-by-step with rich UI (drag & drop for H₂O, H⁺, e⁻), per-step validation, and an atom/charge counter. No backend. All logic runs client-side.
>
> ### TECH CHOICES (required)
>
> * React + TypeScript (Vite preferred)
> * Tailwind CSS for styling
> * State machine (custom reducer or XState)
> * No backend, no external chemistry libs
> * Session state in memory; optional localStorage persistence
>
> ### DOMAIN RULES
>
> * Agents: OA list (MnO₄⁻/H⁺, Cr₂O₇²⁻/H⁺, …), RA list (Mg, Zn, SO₂, …)
> * Randomly select two agents per question
>
>   * OA+RA: may react if in reaction bank
>   * OA+OA / RA+RA: no reaction
> * Reaction bank: predefine which OA–RA pairs react, with canonical half-equations
> * Medium: Acidic only (H⁺ and H₂O allowed, no OH⁻)
> * Example reductions in acid: MnO₄⁻ → Mn²⁺, Cr₂O₇²⁻ → Cr³⁺, O₂ → H₂O, etc.
> * Example oxidations in acid: Mg → Mg²⁺, I⁻ → I₂, SO₂ → SO₄²⁻, etc.
>
> ### USER FLOW
>
> * **Start screen**: choose 3 or 5 questions, click *Start*
> * **Question screen**:
>
>   * Show reagents (A + B), labeled OA/RA
>   * Multiple choice (4 options: Both react, OA only, RA only, No reaction)
>   * Submit → feedback banner
>   * If reaction proceeds → balancing workspace appears
> * **Balancing workspace** (3 steps):
>
>   1. Balance atoms except H/O with coefficients.
>   2. Balance O with H₂O, H with H⁺ (drag/drop or buttons).
>   3. Balance charges with e⁻ (drag/drop).
>
>   * Atom/charge counter shows live deltas.
>   * Combine & simplify: equalize electrons, merge halves, cancel electrons, auto-suggest H₂O/H⁺ cancellations.
> * **Review screen**: show correctness, final net ionic equation (or “No reaction”)
> * **End of set**: summary of score
>
> ### VALIDATION
>
> * Enforce step gating (must balance before continuing)
> * Show hints (“Oxygen is short by 2”, “Add 2 e⁻ to left”, etc.)
> * Ensure Cu²⁺ always reduces to Cu(s), never Cu⁺
>
> ### ACCEPTANCE CRITERIA
>
> * Fully client-side
> * Randomized OA/RA pairs, with reaction/no-reaction correctness
> * MC options always include “No reaction”
> * Drag/drop tokens restricted to correct steps
> * Final equation simplified and electrons removed
> * Works mobile & desktop, accessible (keyboard + ARIA live feedback)

---

## ✅ Implementation (Answer)

This repo contains a **production-ready** Vite + React + TypeScript project implementing the full requirements:

* **Project structure**

  * `src/data/` → species, agents, and reaction bank
  * `src/utils/` → chemistry logic (atom/charge counters, combine & simplify)
  * `src/components/` → UI building blocks (StartForm, QuestionHeader, MultipleChoice, HalfEquationCard, CombinePanel, ReviewCard, etc.)
  * `src/state.ts` → reducer/state machine, MC evaluation, question generator
  * `src/App.tsx` → orchestrates stages `Start → Question → Balancing → CombineSimplify → Review → Done`

* **Chemistry logic**

  * `reactionBank.ts` seeds OA–RA pairs, with canonical balanced half-equations in acidic medium
  * `chem.ts` validates balances, computes element/charge deltas, electron equalization, combine & simplify

* **UI features**

  * Drag & drop tokens (H₂O, H⁺, e⁻), with keyboard button alternatives
  * Atom/charge counter pills (✓, +n, −n), color-coded
  * Stepper UI (1–3) enforces balancing order
  * Feedback banners (correct/incorrect with explanation)
  * Progress bar + score tracking
  * Mobile responsive grid layouts
  * Accessible with ARIA live regions

* **Persistence**

  * Current session in memory
  * Last session auto-saved in `localStorage`

---

## 🚀 Running the App

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Open in browser (Vite will print local URL)
```

---

## 🧪 Example Workflows

* If you draw `MnO₄⁻/H⁺` (OA) + `Fe²⁺` (RA):

  * MC correct: *Both reagents reacted*
  * Reduction half: `MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O`
  * Oxidation half: `Fe²⁺ → Fe³⁺ + e⁻`
  * Combined: `MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺`

* If you draw `Cl₂` (OA) + `Br₂` (OA):

  * MC correct: *No reaction*
  * Skip balancing, show “No reaction” in review

---

## 📂 File Structure

```
redox-balancer/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── types.ts
    ├── state.ts
    ├── hooks/
    │   └── useLocalStorage.ts
    ├── data/
    │   ├── agents.ts
    │   ├── species.ts
    │   └── reactionBank.ts
    ├── utils/
    │   ├── random.ts
    │   └── chem.ts
    └── components/
        ├── StartForm.tsx
        ├── QuestionHeader.tsx
        ├── MultipleChoice.tsx
        ├── FeedbackBanner.tsx
        ├── ProgressBar.tsx
        ├── AtomCounter.tsx
        ├── DragPalette.tsx
        ├── HalfEquationCard.tsx
        ├── CombinePanel.tsx
        └── ReviewCard.tsx
```

---

## 🔮 Future Enhancements

* Teacher mode: disable certain OA–RA pairs
* More detailed feedback per balancing step (showing what’s missing)
* Export results (PDF/CSV)
* Gamification: streaks, difficulty levels

---

## 👨‍🔬 Credits

* Prompt authored by **\Hillman**
* Implementation generated by **ChatGPT (GPT-5)**
* All chemistry logic manually encoded — no external chemistry libraries.

---

## 🧱 How to Use Prompt (Role Play)

**Role:** You are a **senior frontend engineer** with **10+ years of experience** building educational and scientific web applications.
Before writing code, you always ask **clarifying questions** to remove ambiguity and ensure full coverage of requirements.

### Example Questions Before Generating Code

1. Should the project be built with **Vite** or **Create React App**? (You mentioned Vite is preferred — confirm.)
2. Do we need **persistent storage** (localStorage) or is in-memory session enough?
3. Should **drag-and-drop** be mandatory, or should we also support **increment/decrement buttons** for accessibility?
4. Should the **reaction bank** include *all possible OA–RA pairs* or only a predefined subset?
5. Do we need to handle **oversimplification** cases (where users cancel too much H₂O/H⁺), or just enforce minimal canonical equations?
6. How detailed should the **feedback messages** be? (Short hints, or full step-by-step explanation?)
7. Should the app be designed **mobile-first** or primarily for desktop, with mobile support secondary?

After you (the product owner) confirm these, I will generate the project.

---

## 🔥 Re-Generated Prompt (Stronger AI Instruction)

Here is a **powerful, clarified prompt** you can reuse with AI systems to generate this project:

```
ROLE: You are a senior frontend engineer with 10+ years experience in building interactive educational web apps.
You will build a single-page app for chemistry students to practice balancing redox equations in acidic medium.
Before generating code, always ask clarifying questions about tech choices, data scope, accessibility, and validation.
Once confirmed, generate production-ready code.

PROJECT REQUIREMENTS:

1. **Tech stack**
   - React + TypeScript (prefer Vite over CRA).
   - Tailwind CSS for styling.
   - Lightweight state machine (custom reducer or XState).
   - All logic client-side. No backend.
   - Persist session state in memory, with optional localStorage for last session.

2. **Chemistry domain rules**
   - Agents: OA list (MnO₄⁻/H⁺, Cr₂O₇²⁻/H⁺, dilute HNO₃, conc. HNO₃, conc. H₂SO₄, O₂, Cl₂, Br₂, Ag⁺, Cu²⁺, Fe³⁺).
   - RA list (Mg, Zn, SO₂, SO₃²⁻, Fe²⁺, I⁻, Br⁻).
   - Random selection of two agents per question.
   - OA+RA pairs react if found in a predefined reaction bank.
   - OA+OA or RA+RA pairs → “No reaction”.
   - All reactions in **acidic medium** (only H⁺ and H₂O allowed, no OH⁻).
   - Canonical products: e.g. MnO₄⁻ → Mn²⁺, Fe²⁺ → Fe³⁺, Cu²⁺ → Cu(s) (2e⁻ only).
   - Reaction bank enumerates allowed OA–RA pairs, with canonical half-equations for validation.

3. **User flow**
   - Start screen: choose 3 or 5 questions, click “Start”.
   - Question screen: display agents (labeled OA/RA), show 4 multiple-choice options (Both react, OA only, RA only, No reaction).
   - Immediate feedback after MC submission.
   - If reaction proceeds → balancing workspace.
   - Balancing workspace:
     - Step 1: balance atoms except H/O with coefficients.
     - Step 2: drag/drop H₂O and H⁺ (or adjust via buttons).
     - Step 3: drag/drop e⁻ to balance charges.
   - Atom/charge counter shows live deltas.
   - Combine & simplify: equalize electrons, merge halves, cancel electrons, auto-suggest H₂O/H⁺ cancellations.
   - Review: show correctness, final net ionic equation, question progress.
   - End: summary with score.

4. **Validation & rules**
   - Step gating: cannot advance until current step is balanced.
   - Feedback hints: “Oxygen is short by 2”, “Add 2 e⁻ to left”.
   - Prevent invalid moves (e.g., adding e⁻ in Step 1).
   - Cu²⁺ always → Cu(s), never Cu⁺.

5. **UI/UX**
   - Responsive design, mobile + desktop.
   - Drag-and-drop + keyboard accessible buttons.
   - ARIA live regions for feedback.
   - Color-coded atom/charge pills for balance status.
   - Clean Tailwind cards and stepper components.

6. **Acceptance criteria**
   - Fully client-side, no APIs.
   - Random agent selection covers OA–OA, RA–RA, OA–RA.
   - Multiple-choice options always include “No reaction”.
   - Final equation simplified with no leftover electrons.
   - Accessible and responsive.

OUTPUT:
- A full Vite + React + TypeScript + Tailwind project.
- Clear file structure with comments.
- Seeded reaction bank and species dictionary.
- No external chemistry libraries.
```

---
