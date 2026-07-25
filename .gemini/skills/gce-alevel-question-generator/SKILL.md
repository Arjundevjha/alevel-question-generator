---
name: gce-alevel-question-generator
description: Best practices and architectural patterns for generating Singapore GCE A-Level (H2 Math 9758, H2 Physics 9749, H2 Chem 9729) examination papers with parallel topic coverage and 1.8 mins/mark time scaling.
---

# GCE A-Level Exam Generator Architecture & Rules

## 1. Parallel Topic-By-Topic Generation Pattern
- Never request multi-topic exam papers in a single monolithic LLM prompt. Context length attention decay causes dropped or skipped topics.
- Map each selected topic 1-to-1 with dedicated question slots (`questionSpecs`).
- Execute individual, topic-focused requests in parallel using `Promise.all` (`generateSingleQuestionForTopic`).
- Guarantee 100% topic coverage: 1 request = 1 topic question.

## 2. Time & Question Frequency Scaling
- **Total Paper Duration (Minutes)**: $\text{Duration} = \text{Math.round}(\text{targetMarks} \times 1.8)$ minutes.
- **Question Frequency Scaling**: Target $\approx \text{Math.round}(\text{targetMarks} / 5.0)$ questions so students attempt high-density practice drills (e.g. 20M = 4 questions, 30M = 6 questions, 50M = 10 questions).

## 3. Selective Non-Spoiling Visual Diagrams
- Omit pre-drawn SVG diagrams for graph sketching, asymptote equations, or turning point questions (`hasDiagram: false`).
- Include SVG diagrams ONLY when visual context is essential (e.g. physical apparatus, D.C. potentiometer circuits, electric/magnetic field lines, plane intersection spatial diagrams).

## 4. Top JC Prelim Cognitive Rigor
- Mandate multi-step algebraic derivations, non-standard parametric constants ($a, b, k$), multi-stage physical systems (impulse wall collisions, pivoted SHM torque differential equations), and 5-letter organic structural elucidation schemes.
- Enforce official SEAB mark schemes with clear breakdown tags ([M1] Method, [A1] Accuracy, [B1] Independent, [E1] Explanation).
