# Final Year Project (FYP) — Frogless: A Computable Data Model and Materials Calculator for Crochet & Amigurumi Patterns

- **Student:** Chloe Chua (Chua Jia Ying, Chloe)
- **App Name:** Frogless
- **Supervisor:** Goh Wang Ling
- **Project Type / Timeline:** NTU Final Year Project (FYP 2026 S1, Aug 2026 – May 2027)
- **Tech Stack:** Flutter (Android & iOS), Supabase (PostgreSQL), 3D interactive stitch viewer

## 1. Overview & Motivation
Crochet is a fibre art using structured elements like stitches, rows, increases, and decreases that can be represented digitally as a graph of connected stitches. Most crochet patterns are shared as written text or hand-drawn charts, which computers cannot easily parse because they do not explicitly record how each stitch connects to the round below.

While existing tools (Crochets, AmiLab, Crochet 3D, Knotly) can count stitches, visualize 3D shapes, or give rough yarn/size estimates, none publish experimental accuracy comparisons against real finished crocheted pieces. **Frogless** bridges this gap in two parts:
1. **A computable data model and calculation engine** for round/amigurumi crochet patterns.
2. **A cross-platform Flutter + Supabase mobile app (Frogless)** letting crafters build, validate, save, calculate, and view patterns in 3D, backed by measured calibration experiments.

## 2. Aim, Research Questions & Objectives
**Aim:** Represent crochet patterns in a computable form and test how accurately that representation predicts yarn use and finished physical size.

**Research Questions:**
1. How can a crochet pattern be represented in a form a computer can work with?
2. What does a model need to know about a pattern and its materials to estimate yarn use and finished size?
3. How close do those estimates come to real pieces crocheted under controlled conditions, and where are they furthest off?

**Objectives:**
- Design a human- and machine-readable stitch-level data model and validation engine.
- Develop yarn use and finished size estimation formulas calibrated with measured test swatches, then test predictions against 3–5 real crocheted pieces using relative RMS error.
- Build the **Frogless** Flutter + Supabase app to demonstrate pattern building, cloud saving, validation, estimation, and 3D stitch inspection.

## 3. Scope & Features
- **Main Features:** Sign-in and cloud saving, crochet calculator (stitch counts, yarn use, finished size), pattern checker pinpointing the exact round and stitch error, drag-and-drop stitch blocks, stitch-to-stitch linking, calibration experiment & accuracy testing. Scoped to amigurumi (worked in rounds) using single crochet (`sc`), half double crochet (`hdc`), and double crochet (`dc`).
- **Good-to-Have:** Interactive 3D stitch view (drag to rotate, tap any stitch to inspect its type, what it works into, and what it holds up), showcase gallery for posting patterns, pattern export.
- **Stretch Goals:** Multi-piece assembly guides, multiple colors, personal gauge support, flat pieces worked in rows.

## 4. Data Model & Validation Engine
Stored in **PostgreSQL (Supabase)** as a relational hierarchy: `Pattern` → `Round` → `Stitch Block` → `Stitch Type`, paired with a `Stitch Calibration` table keyed by `(stitch_type, yarn_weight_category, hook_size_mm)`.
- Each stitch block stores a stitch type and repeat count (e.g. `round 2: 6 sc` is stored as one record).
- Each stitch type defines how many stitches it **uses** from the previous round and how many it **makes** for the next round:
  - `sc`, `hdc`, `dc`: uses 1, makes 1 (change 0)
  - `inc` (2 sc in one): uses 1, makes 2 (change +1)
  - `dec` (sc2tog): uses 2, makes 1 (change −1)
  - `sl st` (join only): uses 0, makes 0 (change 0)

**Validation Rules (7 rules):**
1. Every round has blocks and every repeat count is at least 1.
2. Rounds are numbered sequentially (1, 2, 3…) with no gaps or duplicates.
3. Round 1 works into the magic ring (not checked against a round below).
4. Each round uses the exact number of stitches the previous round made.
5. Every round except the last makes at least 1 stitch.
6. Any stated stitch count matches the calculated count (planned).
7. Repeat groups are contiguous, exist, and are non-empty.

## 5. Yarn & Size Estimation Math
- **Yarn Estimate:** Multiplies each block's repeat count by the measured yarn-per-stitch for that `(stitch_type, yarn_weight, hook_size)` and sums across the pattern. Standard deviations are summed directly (rather than scaled down) because individual crocheters tend to crochet consistently tightly or loosely across a whole piece.
- **Size Estimate:** Models each round as a circle where circumference $C$ = sum of stitch widths and radius $r = C / (2\pi)$. Finished width = $2 \times \max(r)$. Each round's added vertical height is computed geometrically along the slope: $\Delta z = \sqrt{h^2 - (\Delta r)^2}$, summed across all rounds for total height. Rounds where $\Delta r > h$ add 0 height and are flagged with a warning.

## 6. Calibration Experiment
- Testing 3 stitch types (`sc`, `hdc`, `dc`) × 1 yarn weight (DK, weight 3) × 2 hook sizes (`3.0 mm`, `3.5 mm`) = 6 combinations × 3 swatches each = **18 calibration swatches** (each a 10-round tube of 18 stitches/round crocheted by Chloe from the same yarn ball).
- Measurements per swatch: unravel 2 rounds to measure exact yarn length per stitch, double flat tube width ÷ 18 for stitch width, and tube height ÷ 10 for stitch height.
- Progress at Interim Report: completed pilot swatches and 2 of 18 calibration swatches (C01 and C02), finishing remaining swatches over the semester break before running Semester 2 accuracy tests on 3–5 full amigurumi pieces.

## 7. The Frogless App & Prototype
- Built in **Flutter + Supabase** for both Android and iOS.
- Implemented so far: user sign-in, cloud-saved patterns, "My Patterns" list, pattern builder (name, hook size, yarn weight, rounds, stitch blocks, repeat counts, reordering, join type), and Results screen with stitch counts, estimates, and validation error reporting.
- Prototype screens designed for the next iteration include:
  - Inline round error banners with one-tap fix suggestions (e.g. "Round 9 works into 20 of 24 stitches. 4 left unworked. Set repeat to 6 / Show in 3D").
  - Interactive **3D stitch view** (color-coded for `sc`, `inc`, `dec`, `unworked`) where users rotate and tap individual stitches to see which stitch it works into and whether anything is worked into it — replacing a static flat radial diagram.
  - Clean Estimates tab displaying total yarn (m), total stitches, estimated height (cm), and widest diameter (cm).

## 8. Semester 2 Plan
- **Weeks 1–2:** Finish and measure 3–5 real test amigurumi pieces (yarn used, height, circumference at marked rounds, consistent stuffing).
- **Weeks 3–4:** Compute per-piece errors and overall relative RMS error, compare with existing tools, and analyze error sources (tension, stuffing, joins, mixed-height rounds).
- **Weeks 5–7:** Drag-and-drop builder polish, UI testing, showcase gallery, and interactive 3D rotate/tap-to-inspect stitch view.
- **Weeks 8–13:** Final report and FYP presentation.
