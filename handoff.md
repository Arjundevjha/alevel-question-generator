# Session Handoff & Project State

## Executive Summary
The Singapore GCE A-Level H2 Mathematics (9758), H2 Physics (9749), and H2 Chemistry (9729) Question Paper Generator & AI Grader has been updated with strict **1.8 mins/mark time scaling** and **dynamic AI question count allocation**.

## Dynamic Time Scaling Formula (`lib/gemini.js`)
- `Duration (Mins) = Math.round(targetMarks * 1.8)`
  - **25 Marks**: 45 Minutes (~3-4 questions)
  - **50 Marks**: 1 Hour 30 Minutes (~6-8 questions)
  - **75 Marks**: 2 Hours 15 Minutes (~9-11 questions)
  - **100 Marks**: 3 Hours (~12-14 questions)
- **Prompt Engineering**: Instructs Gemini API to dynamically generate novel questions across selected topics scaled precisely to the $1.8\text{ min/mark}$ time budget.
- **Verification**: Tested & verified in `scratch/test_paper_generation.js`.
