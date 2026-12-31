# Race Pace Calculator — Spec

Oct 27, 2026 · @An

## 1. Why

Beginner runners usually know one race time but can't turn it into three things they need: a realistic goal for a longer race, how fast to run in training, and how to pace race day. Without that, most run every workout at the same medium effort.

**Who it's for:** beginner-to-intermediate runners with one recent race result.

**Why build it now:** it's a 2-week practice run for front-end work and test-first development, and its calculation module becomes the pace engine inside RunIt.

## 2. What

A single-page web app, live at a public Vercel URL, with a public GitHub repo. The runner enters one race result and gets predicted race times, training pace zones, and a splits table for a goal race.

### Features

Each feature has an ID so commits, tests, and tasks can reference it.

| ID   | Feature             | Acceptance criteria                                                                                                                          |
| ---- | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-1 | Race input          | User picks a distance (5K, 10K, half, marathon, or custom number + unit) and enters a time as h, m, s. Results update without a page reload. |
| FR-2 | Race predictions    | Shows predicted time and pace for 5K, 10K, half, marathon. The input distance shows the user's actual time, labeled "your time".             |
| FR-3 | Training pace zones | Shows Interval, Tempo, Easy as a pace range (fast–slow), plus a note that long runs use Easy pace.                                           |
| FR-4 | Goal race splits    | User picks a goal distance and goal time. Shows split number, split distance, cumulative time. Even pacing.                                  |
| FR-5 | Unit toggle         | min/km vs min/mi toggle converts every pace on screen.                                                                                       |

**Display formats:** times as `h:mm:ss` (or `mm:ss` under one hour); paces as `m:ss/mi` or `m:ss/km`. Round to the nearest second for display only.

### Domain rules

**Constants:** 1 mi = 1.609344 km · 5K = 5 km · 10K = 10 km · half = 21.0975 km · marathon = 42.195 km.

**Race prediction (Riegel):** T1 is the known time over distance D1; T2 is the predicted time over D2.

```latex
T_2 = T_1 \times \left(\frac{D_2}{D_1}\right)^{1.06}
```

**Pace:** pace (s/km) = time (s) ÷ distance (km). Pace (s/mi) = pace (s/km) × 1.609344.

**Training zones:** multipliers on the runner's 5K pace (predicted via Riegel if the input isn't a 5K). Above 1 means slower. The multipliers approximate Jack Daniels' VDOT training paces (Daniels & Gilbert, 1979, _Oxygen Power_; zone percentages from _Daniels' Running Formula_) for 5K times of 25–35 min, the beginner range. Daniels runs long runs at Easy pace, so there is no separate long-run zone.

| Zone     | 5K-pace multiplier (fast–slow) |
| -------- | ------------------------------ |
| Interval | 0.95 – 0.97                    |
| Tempo    | 1.04 – 1.07                    |
| Easy     | 1.25 – 1.33                    |

**Worked example (your first test values)** — input: 5K in 28:00 (1680 s).

| Output                  | Expected          |
| ----------------------- | ----------------- |
| 5K pace                 | 5:36/km · 9:01/mi |
| Predicted 10K           | 58:23             |
| Predicted half marathon | 2:08:48           |
| Predicted marathon      | 4:28:33           |
| Interval zone           | 8:34 – 8:45/mi    |
| Tempo zone              | 9:22 – 9:39/mi    |
| Easy zone               | 11:16 – 11:59/mi  |

Riegel tends to be optimistic for beginners at the marathon, so the UI notes that predictions assume proper training for that distance.

### Validation

Invalid input never crashes the page and never shows `NaN`: results hide and an inline message explains the fix.

| Case                                       | Rule                                                          | Message shown                                            |
| ------------------------------------------ | ------------------------------------------------------------- | -------------------------------------------------------- |
| Empty or zero time                         | Total time must be > 0 s                                      | "Enter your race time."                                  |
| Minutes or seconds ≥ 60                    | Reject; don't roll over                                       | "Minutes and seconds must be 0–59."                      |
| Negative or non-numeric                    | Reject                                                        | "Use whole numbers only."                                |
| Custom distance ≤ 0                        | Reject                                                        | "Distance must be greater than 0."                       |
| Custom distance < 1 km or > 100 km         | Reject                                                        | "Distance must be between 1 and 100 km."                 |
| Pace faster than 2:30 /km                  | Reject as likely typo                                         | "That's faster than the world record — check your time." |
| Goal distance not a whole number of splits | Last split is partial (a marathon in miles ends with 0.22 mi) | —                                                        |

### Interface contract

What each file in `src/lib/` exports. Signatures are designed per task (T7); a module's block is filled in when its task starts.

```ts

//units.ts - all distances in km
FIVE_KM: number             // 5
TEN_KM: number              // 10
HALF_MARATHON_KM: number    // 21.0975
MARATHON_KM: number         // 42.195
KM_PER_MILE: number         // 1.609344
type Unit = "km" | "mi";
convertKmToMile(kilometers: number) : number
convertMileToKm(miles: number) : number

// time.ts
parseTime(hours: number, minutes: number, seconds: number): number
formatDuration(totalSeconds: number): string
formatPace(secondsPerKm: number, unit: Unit): string

// predict.ts
const RIEGEL_EXPONENT = 1.06 // fatigue added onto longer races
predictTime(knownSec: number, knownKm: number, targetKm: number): number

// zones.ts
// Approximates Daniels' VDOT paces for 25–35 min 5K times; no Long run zone (Daniels uses Easy pace)
type Zone = {
  name: string;
  fastSecPerKm: number;
  slowSecPerKm: number;
};
const ZONE_MULTIPLIERS = [
  { name: "Interval", fastMult: 0.95, slowMult: 0.97 },
  { name: "Tempo", fastMult: 1.04, slowMult: 1.07 },
  { name: "Easy", fastMult: 1.25, slowMult: 1.33 },
];
trainingZones(fiveKSec: number): Zone[]

// splits.ts
type Split = { splitNumber: number; distanceKm: number; cumulativeKm:number; cumulativeSec: number };
evenSplits(goalSec: number, goalKm: number, splitKm: number): Split[]

// validate.ts
type ValidationResult = { ok: true } | { ok: false; message: string };
validateRaceInput(hours: number, minutes: number, seconds: number, km: number): ValidationResult
```

### Definition of done

- Live on Vercel with a public URL
- Every `src/lib/` function has passing unit tests in CI
- Works at 375px phone width and on desktop
- README has a description, screenshot, live link, formulas, and run steps

## 3. Constraints

**Must**

- Do all math in seconds and kilometers; convert to miles or strings only at display time
- Keep `src/lib/` pure TypeScript: no React, DOM, or browser imports
- Write each `src/lib/` test before the function it tests
- Keep CI (lint, type-check, tests) green on `main`
- Work at 375px phone width with no horizontal scroll
- Use only the fixed stack: Vite, React, TypeScript, Vitest, Oxlint, Prettier, GitHub Actions, Vercel, Tailwind

**Must not**

- Show `NaN`, `Infinity`, or a blank result for any input
- Round during calculation (display only)
- Add a feature, dependency, or behavior that isn't in this spec without updating the spec first
- Paste in code you didn't write and can't explain line by line; An writes the code, Claude reviews and hints

**Out of spec (v1)**

- Backend, database, user accounts, saved history
- Heart-rate zones, elevation, weather, or temperature adjustments
- Offline mode, installable app, multiple languages
- Full VDOT equations (planned v2 upgrade; v1 approximates them with multipliers)

## 4. Current state

**Target layout**

```
race-pace-calculator/
├── specs/spec.md             # this doc, exported
├── .github/workflows/ci.yml
├── src/
│   ├── lib/                  # pure logic, no React
│   │   ├── units.ts          # km ↔ mi, distance constants
│   │   ├── time.ts           # parse + format times and paces
│   │   ├── predict.ts        # Riegel predictions
│   │   ├── zones.ts          # training pace zones
│   │   ├── splits.ts         # goal race splits
│   │   └── validate.ts       # rules from the Validation table
│   ├── components/           # RaceInput, Predictions, Zones, Splits, UnitToggle
│   └── App.tsx
└── tests/                    # <module>.test.ts, one per lib
```

**Patterns to follow**

| Thing      | Convention                                               | Example                             |
| ---------- | -------------------------------------------------------- | ----------------------------------- |
| Lib files  | camelCase, one concern per file                          | `predict.ts`                        |
| Components | PascalCase, one per file                                 | `RaceInput.tsx`                     |
| Tests      | mirror the module name                                   | `tests/predict.test.ts`             |
| Commits    | Conventional Commits + task or FR ID                     | `feat(FR-2): add Riegel prediction` |
| Data flow  | components call `src/lib/`; lib never imports components | —                                   |

**Tooling done:** Vite + React + TypeScript scaffold, GitHub Action CI, Oxlint, Prettier, CI
**Modules done:** units.ts, time.ts, predict.ts, splits.ts, zones.ts, validate.ts

## 5. Tasks

Done by Tue Nov 10, 2026. Each task is one commit and is finished only when its **Verify** check passes.

**Setup (Oct 27)**

- [x] **T1** Create GitHub repo `race-pace-calculator`. _Verify:_ repo page loads on GitHub.
- [x] **T2** Scaffold Vite + React + TypeScript. _Verify:_ `npm run dev` shows the starter page.
- [x] **T3** Add Vitest with one placeholder test. _Verify:_ `npm test` reports 1 passing.
- [x] **T4** Add Prettier . _Verify:_ `npm run lint` and `npm run format:check` both pass.
- [x] **T5** Export this doc to `specs/spec.md` and push. _Verify:_ `specs/spec.md` visible on `main`.
- [x] **T6** Write `ci.yml` (lint, typecheck, test). _Verify:_ green check on GitHub Actions.

**Core logic, test-first (Oct 28 – Nov 1)**

- [x] **T7** Decide the open questions below and record answers here. _Verify:_ every question has an answer.
  - Zone model: 5K-pace multipliers, calibrated against Daniels' VDOT paces for 25–35 min 5Ks (simple to implement and test); full VDOT equations are a v2 upgrade
  - Long run zone: dropped, because Daniels runs long runs at Easy pace; the UI notes this instead
  - Interface contract: Design my own, to learn the in and out of front end designing
  - Split length: Fixed, introduce more data mean more edge case so for now fixed is good
  - Default unit: Minute/mile, audience gravitate toward US
  - Goal time default: Prefill, beginner usually doesn't know how to set goal so a prefill is good
  - Styling: Tailwind, to practice Tailwind for bigger app
  - Tests: tests/ folder, included in tsconfig.app.json
  - Component tests: deffered to the next prodject, v1 uses the manual UI checklist + build check in CI
- [x] **T8** `units.ts`. _Verify:_ tests pass for 1 mi = 1.609344 km and marathon = 42.195 km.
- [x] **T9** `parseTime` + `formatDuration`. _Verify:_ (0, 28, 0) → 1680; 1680 → "28:00"; 16113 → "4:28:33"; round-trip test passes.
- [x] **T10** `formatPace`. _Verify:_ 336s/km → "5:36/km" and "9:01/mi".
- [x] **T11** `predictTime` (FR-2). _Verify:_ all three predictions in the worked example match to the second.
- [x] **T12** `trainingZones` (FR-3). _Verify:_ all three zones match the worked example.
- [x] **T13** `evenSplits` (FR-4). _Verify:_ marathon in miles gives 27 splits, last is 0.22 mi, final cumulative time equals goal time.
- [x] **T14** `validateRaceInput`. _Verify:_ one passing test per Validation row.

**UI (Nov 2 – Nov 6)**

- [x] **T15** RaceInput form (FR-1). _Verify:_ entering 5K / 28:00 updates results with no reload; bad input shows its message.
- [x] **T16** Predictions view (FR-2). _Verify:_ shows 58:23 / 2:08:48 / 4:28:33; the 5K row says "your time".
- [x] **T17** Zones view (FR-3). _Verify:_ three ranges and the long-run note match the worked example.
- [x] **T18** Splits view (FR-4). _Verify:_ Shows split number, distance covered so far, cumulative time
- [ ] **T19** Unit toggle (FR-5). _Verify:_ every pace on screen switches units.
- [ ] **T20** Responsive layout. _Verify:_ no horizontal scroll at 375px in browser dev tools.

**Ship (Nov 7 – Nov 10)**

- [ ] **T21** Deploy to Vercel from `main`. _Verify:_ public URL loads; a new push redeploys.
- [ ] **T22** README. _Verify:_ has description, screenshot, live link, formulas, run steps.
- [ ] **T23** Final check on a real phone and desktop. _Verify:_ every Definition of done item holds.
