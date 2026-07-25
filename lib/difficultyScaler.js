/**
 * Difficulty Scaling Logic for GCE A-Level Questions
 * Scales difficulty automatically based on topic breadth and cognitive targets (AO1, AO2, AO3)
 */

export function calculateDifficulty(selectedTopicCount, manualOverride = "auto") {
  if (manualOverride !== "auto") {
    switch (manualOverride) {
      case "basic":
        return {
          level: 1,
          label: "Basic / Foundational",
          synopticTier: "Focused Single-Concept",
          stars: "★☆☆☆☆",
          color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
          aoDistribution: "70% AO1 (Recall & Direct Application), 30% AO2 (Problem Solving)",
          description: "Ideal for initial topical revision. Direct application of core definitions, standard algorithms, and textbook formulas."
        };
      case "standard":
        return {
          level: 3,
          label: "Standard GCE A-Level",
          synopticTier: "Dual-Concept Integration",
          stars: "★★★☆☆",
          color: "text-blue-400 bg-blue-500/10 border-blue-500/20",
          aoDistribution: "30% AO1, 50% AO2, 20% AO3 (Analysis & Synthesis)",
          description: "Matches typical GCE A-Level Prelim & SEAB examination standards. Requires linking 2 concepts with multi-part questions."
        };
      case "advanced":
        return {
          level: 4,
          label: "Advanced A-Level",
          synopticTier: "Multi-Topic Synthesis",
          stars: "★★★★☆",
          color: "text-amber-400 bg-amber-500/10 border-amber-500/20",
          aoDistribution: "20% AO1, 50% AO2, 30% AO3",
          description: "High cognitive demand. Bridges multiple syllabus sections with non-standard scenarios and rigorous mark allocations."
        };
      case "distinction":
        return {
          level: 5,
          label: "Synoptic Distinction (H3 Bridge)",
          synopticTier: "Cross-Disciplinary Distinction",
          stars: "★★★★★",
          color: "text-purple-400 bg-purple-500/10 border-purple-500/20",
          aoDistribution: "10% AO1, 40% AO2, 50% AO3 (Novel Context & Evaluation)",
          description: "A grade distinction challenger questions. Integrates 4+ syllabus topics, novel real-world contexts, and proofs."
        };
    }
  }

  // Automatic scaling based on number of selected topics
  if (selectedTopicCount <= 1) {
    return {
      level: 2,
      label: "Foundational (1 Topic)",
      synopticTier: "Single Topic Focused",
      stars: "★★☆☆☆",
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      aoDistribution: "60% AO1, 40% AO2",
      description: "Auto-scaled: Single topic selected. Questions focus on deep topical mastery and fundamental problem solving."
    };
  } else if (selectedTopicCount === 2) {
    return {
      level: 3,
      label: "Standard A-Level (2 Topics)",
      synopticTier: "Dual Topic Interlock",
      stars: "★★★☆☆",
      color: "text-blue-400 bg-blue-500/10 border-blue-500/20",
      aoDistribution: "30% AO1, 50% AO2, 20% AO3",
      description: "Auto-scaled: 2 topics selected. Questions interlock concepts from both topics into structured sub-parts."
    };
  } else if (selectedTopicCount === 3) {
    return {
      level: 4,
      label: "Advanced Synoptic (3 Topics)",
      synopticTier: "Triple Topic Synthesis",
      stars: "★★★★☆",
      color: "text-amber-400 bg-amber-500/10 border-amber-500/20",
      aoDistribution: "20% AO1, 45% AO2, 35% AO3",
      description: "Auto-scaled: 3 topics selected. Questions require synthesizing techniques across three separate units."
    };
  } else {
    return {
      level: 5,
      label: "Synoptic Distinction (4+ Topics)",
      synopticTier: "Broad Synoptic Challenge",
      stars: "★★★★★",
      color: "text-purple-400 bg-purple-500/10 border-purple-500/20",
      aoDistribution: "10% AO1, 40% AO2, 50% AO3",
      description: "Auto-scaled: 4+ topics selected. Distinction level paper featuring multi-stage synoptic questions and novel problem contexts."
    };
  }
}
