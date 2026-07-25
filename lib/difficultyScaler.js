/**
 * Difficulty Scaling Logic for GCE A-Level Questions
 * Elevated Auto-Scaling: Aligned with Top JC Prelim & SEAB Distinction Standard (Raffles / Hwa Chong JC)
 */

export function calculateDifficulty(selectedTopicCount, manualOverride = "auto") {
  if (manualOverride !== "auto") {
    switch (manualOverride) {
      case "basic":
        return {
          level: 2,
          label: "Standard A-Level",
          synopticTier: "Focused Single-Concept",
          stars: "★★☆☆☆",
          color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
          aoDistribution: "40% AO1 (Recall & Direct Application), 60% AO2 (Problem Solving)",
          description: "Solid A-Level topical practice. Core definitions, multi-step algebraic manipulation, and standard algorithms."
        };
      case "standard":
        return {
          level: 3,
          label: "Advanced A-Level",
          synopticTier: "Dual-Concept Integration",
          stars: "★★★☆☆",
          color: "text-blue-400 bg-blue-500/10 border-blue-500/20",
          aoDistribution: "25% AO1, 50% AO2, 25% AO3 (Analysis & Synthesis)",
          description: "Matches typical GCE A-Level & JC Prelim examination standards. Requires linking concepts with multi-part questions."
        };
      case "advanced":
        return {
          level: 4,
          label: "JC Prelim Distinction",
          synopticTier: "Multi-Topic Synthesis",
          stars: "★★★★☆",
          color: "text-amber-400 bg-amber-500/10 border-amber-500/20",
          aoDistribution: "15% AO1, 45% AO2, 40% AO3",
          description: "High cognitive demand. Bridges multiple syllabus sections with non-standard scenarios and rigorous proofs."
        };
      case "distinction":
        return {
          level: 5,
          label: "Synoptic Distinction (H3 Bridge)",
          synopticTier: "Cross-Disciplinary Distinction",
          stars: "★★★★★",
          color: "text-purple-400 bg-purple-500/10 border-purple-500/20",
          aoDistribution: "10% AO1, 40% AO2, 50% AO3 (Novel Context & Evaluation)",
          description: "A-Grade distinction challenger questions. Integrates multiple syllabus topics, novel real-world contexts, and proofs."
        };
    }
  }

  // Elevated automatic scaling based on number of selected topics
  if (selectedTopicCount <= 1) {
    return {
      level: 3,
      label: "Standard A-Level (1 Topic)",
      synopticTier: "Topical Mastery Challenge",
      stars: "★★★☆☆",
      color: "text-blue-400 bg-blue-500/10 border-blue-500/20",
      aoDistribution: "25% AO1, 55% AO2, 20% AO3",
      description: "Auto-scaled: 1 topic selected. High-rigor topical mastery matching standard A-Level paper specifications."
    };
  } else if (selectedTopicCount === 2) {
    return {
      level: 4,
      label: "Advanced Prelim (2 Topics)",
      synopticTier: "Dual Topic Synthesis",
      stars: "★★★★☆",
      color: "text-amber-400 bg-amber-500/10 border-amber-500/20",
      aoDistribution: "15% AO1, 50% AO2, 35% AO3",
      description: "Auto-scaled: 2 topics selected. Advanced JC Prelim rigor linking both topics into multi-part analytical questions."
    };
  } else {
    return {
      level: 5,
      label: "Synoptic Distinction (3+ Topics)",
      synopticTier: "Broad Synoptic Challenge",
      stars: "★★★★★",
      color: "text-purple-400 bg-purple-500/10 border-purple-500/20",
      aoDistribution: "10% AO1, 40% AO2, 50% AO3",
      description: "Auto-scaled: 3+ topics selected. Top-tier distinction paper featuring multi-stage synoptic questions and novel problem contexts."
    };
  }
}
