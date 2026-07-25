/**
 * Official Singapore GCE A-Level H2 Syllabi Data
 * - H2 Mathematics (Syllabus 9758)
 * - H2 Physics (Syllabus 9749)
 * - H2 Chemistry (Syllabus 9729)
 */

export const SYLLABUS_DATA = {
  math: {
    code: "9758",
    title: "H2 Mathematics",
    icon: "Calculator",
    color: "from-blue-600 to-indigo-600",
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    description: "Pure Mathematics (Functions, Calculus, Vectors, Complex Numbers) & Probability and Statistics.",
    sections: [
      {
        id: "pure_math_functions",
        name: "Functions & Graphs",
        category: "Pure Mathematics",
        topics: [
          { id: "func_mapping", name: "Functions, Domain, Range & Inverses", weight: 1.0, tags: ["AO1", "AO2"] },
          { id: "func_graphs", name: "Graphing Techniques & Transformations", weight: 1.0, tags: ["AO1", "AO2"] },
          { id: "func_conics", name: "Parametric Equations & Conic Curves", weight: 1.2, tags: ["AO2"] },
          { id: "func_inequalities", name: "Equations & Inequalities (Algebraic/Graphical)", weight: 0.9, tags: ["AO1"] }
        ]
      },
      {
        id: "pure_math_calculus",
        name: "Calculus & Series",
        category: "Pure Mathematics",
        topics: [
          { id: "calc_diff", name: "Differentiation Techniques & Applications (Tangents/Normals, Rates of Change, Maxima/Minima)", weight: 1.2, tags: ["AO1", "AO2"] },
          { id: "calc_series", name: "Maclaurin Series & Small Angle Approximations", weight: 1.1, tags: ["AO2"] },
          { id: "calc_integ_tech", name: "Integration Techniques (Substitution, Parts, Partial Fractions)", weight: 1.2, tags: ["AO1", "AO2"] },
          { id: "calc_integ_app", name: "Definite Integrals, Areas & Volumes of Revolution", weight: 1.3, tags: ["AO2"] },
          { id: "calc_diffeq", name: "Differential Equations (Formulation & Solution)", weight: 1.4, tags: ["AO2", "AO3"] }
        ]
      },
      {
        id: "pure_math_vectors",
        name: "Vectors & Geometry",
        category: "Pure Mathematics",
        topics: [
          { id: "vec_3d", name: "3D Vectors, Scalar & Vector Products", weight: 1.2, tags: ["AO1", "AO2"] },
          { id: "vec_lines_planes", name: "Vector Equations of Lines and Planes", weight: 1.4, tags: ["AO2", "AO3"] },
          { id: "vec_intersections", name: "Intersections, Angles, Distances & Foot of Perpendicular", weight: 1.5, tags: ["AO2", "AO3"] }
        ]
      },
      {
        id: "pure_math_complex",
        name: "Complex Numbers",
        category: "Pure Mathematics",
        topics: [
          { id: "complex_cartesian", name: "Complex Arithmetic & Conjugates", weight: 0.9, tags: ["AO1"] },
          { id: "complex_polar", name: "Polar & Exponential Form (Modulus-Argument)", weight: 1.2, tags: ["AO2"] },
          { id: "complex_loci", name: "Complex Loci & Argand Diagrams", weight: 1.3, tags: ["AO2", "AO3"] },
          { id: "complex_roots", name: "Polynomial Roots & Polynomial Equations", weight: 1.1, tags: ["AO2"] }
        ]
      },
      {
        id: "stats_prob",
        name: "Probability & Distributions",
        category: "Probability & Statistics",
        topics: [
          { id: "stats_pnc", name: "Permutations & Combinations", weight: 1.1, tags: ["AO2"] },
          { id: "stats_prob_laws", name: "Probability Laws, Conditional & Independent Events", weight: 1.1, tags: ["AO1", "AO2"] },
          { id: "stats_binomial", name: "Discrete Random Variables & Binomial Distribution", weight: 1.0, tags: ["AO1", "AO2"] },
          { id: "stats_normal", name: "Continuous Random Variables & Normal Distribution", weight: 1.2, tags: ["AO2"] }
        ]
      },
      {
        id: "stats_inference",
        name: "Statistical Inference & Modeling",
        category: "Probability & Statistics",
        topics: [
          { id: "stats_sampling", name: "Sampling, Unbiased Estimators & Central Limit Theorem", weight: 1.2, tags: ["AO2"] },
          { id: "stats_hypothesis", name: "Hypothesis Testing (1-sample Z & T tests, p-value)", weight: 1.4, tags: ["AO2", "AO3"] },
          { id: "stats_regression", name: "Correlation Coefficient (r) & Linear Regression Lines", weight: 1.0, tags: ["AO1", "AO2"] }
        ]
      }
    ],
    presets: [
      { id: "pure_math_full", name: "Pure Mathematics Comprehensive (Paper 1)", topics: ["func_mapping", "func_graphs", "calc_diff", "calc_integ_tech", "calc_diffeq", "vec_lines_planes", "complex_loci"] },
      { id: "stats_full", name: "Probability & Statistics Mastery", topics: ["stats_pnc", "stats_prob_laws", "stats_binomial", "stats_normal", "stats_hypothesis", "stats_regression"] },
      { id: "synoptic_distinction", name: "Synoptic Distinction Challenge (Cross-Topical)", topics: ["calc_diffeq", "vec_intersections", "complex_loci", "stats_hypothesis"] }
    ]
  },

  physics: {
    code: "9749",
    title: "H2 Physics",
    icon: "Zap",
    color: "from-amber-500 to-orange-600",
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    description: "Mechanics, Waves, Thermodynamics, Electricity & Magnetism, Quantum & Nuclear Physics.",
    sections: [
      {
        id: "phys_mechanics",
        name: "Newtonian Mechanics",
        category: "Core Physics",
        topics: [
          { id: "phys_kinematics", name: "Kinematics & Projectile Motion", weight: 1.0, tags: ["AO1", "AO2"] },
          { id: "phys_dynamics", name: "Dynamics, Momentum & Impulse", weight: 1.1, tags: ["AO1", "AO2"] },
          { id: "phys_forces", name: "Forces, Equilibrium & Upthrust", weight: 1.0, tags: ["AO1"] },
          { id: "phys_wep", name: "Work, Energy & Power", weight: 1.1, tags: ["AO1", "AO2"] },
          { id: "phys_circular", name: "Motion in a Circle & Centripetal Acceleration", weight: 1.2, tags: ["AO2"] },
          { id: "phys_gravitation", name: "Gravitational Fields, Potential & Orbits", weight: 1.3, tags: ["AO2", "AO3"] }
        ]
      },
      {
        id: "phys_oscillations_waves",
        name: "Oscillations & Waves",
        category: "Core Physics",
        topics: [
          { id: "phys_shm", name: "Simple Harmonic Motion (SHM) & Energy", weight: 1.3, tags: ["AO2", "AO3"] },
          { id: "phys_waves", name: "Wave Motion, Polarization & Intensity", weight: 1.0, tags: ["AO1", "AO2"] },
          { id: "phys_superposition", name: "Superposition, Stationary Waves & Diffraction Grating", weight: 1.4, tags: ["AO2", "AO3"] }
        ]
      },
      {
        id: "phys_thermal",
        name: "Thermal Physics",
        category: "Core Physics",
        topics: [
          { id: "phys_thermal_concepts", name: "Temperature Scales & Thermal Energy Transfer", weight: 1.0, tags: ["AO1"] },
          { id: "phys_ideal_gas", name: "Ideal Gas Laws & Kinetic Theory", weight: 1.2, tags: ["AO2"] },
          { id: "phys_thermo_first", name: "First Law of Thermodynamics & PV Cycles", weight: 1.4, tags: ["AO2", "AO3"] }
        ]
      },
      {
        id: "phys_em",
        name: "Electricity & Magnetism",
        category: "Fields & Circuits",
        topics: [
          { id: "phys_electric_fields", name: "Electric Fields, Potential & Coulomb's Law", weight: 1.2, tags: ["AO2"] },
          { id: "phys_dc_circuits", name: "Current of Electricity & D.C. Circuits (Potential Dividers)", weight: 1.3, tags: ["AO2"] },
          { id: "phys_magnetic_fields", name: "Magnetic Fields & Force on Moving Charges/Currents", weight: 1.3, tags: ["AO2"] },
          { id: "phys_emi", name: "Electromagnetic Induction & Faraday's/Lenz's Laws", weight: 1.5, tags: ["AO2", "AO3"] },
          { id: "phys_ac", name: "Alternating Currents, Rectification & Transformers", weight: 1.2, tags: ["AO2"] }
        ]
      },
      {
        id: "phys_modern",
        name: "Modern & Quantum Physics",
        category: "Advanced Physics",
        topics: [
          { id: "phys_quantum", name: "Quantum Physics (Photoelectric Effect, Wave-Particle Duality)", weight: 1.4, tags: ["AO2", "AO3"] },
          { id: "phys_line_spectra", name: "Atomic Line Spectra & Energy Levels", weight: 1.2, tags: ["AO2"] },
          { id: "phys_nuclear", name: "Nuclear Physics (Mass Defect, Binding Energy, Radioactive Decay)", weight: 1.3, tags: ["AO2", "AO3"] },
          { id: "phys_semiconductors", name: "Semiconductors & Band Theory (Option)", weight: 1.1, tags: ["AO1", "AO2"] }
        ]
      }
    ],
    presets: [
      { id: "mechanics_mastery", name: "Newtonian Mechanics & Gravitation", topics: ["phys_kinematics", "phys_dynamics", "phys_circular", "phys_gravitation"] },
      { id: "em_circuits", name: "Electricity, Magnetic Fields & Induction", topics: ["phys_electric_fields", "phys_dc_circuits", "phys_magnetic_fields", "phys_emi"] },
      { id: "quantum_waves", name: "Quantum Physics & Wave Superposition", topics: ["phys_superposition", "phys_quantum", "phys_nuclear"] }
    ]
  },

  chem: {
    code: "9729",
    title: "H2 Chemistry",
    icon: "FlaskConical",
    color: "from-emerald-600 to-teal-600",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    description: "Physical Chemistry (Thermodynamics, Kinetics, Equilibria), Inorganic Chemistry & Organic Synthesis Mechanisms.",
    sections: [
      {
        id: "chem_physical",
        name: "Physical Chemistry",
        category: "Physical Chemistry",
        topics: [
          { id: "chem_atomic", name: "Atomic Structure, Electronic Configuration & Ionisation Energy", weight: 0.9, tags: ["AO1"] },
          { id: "chem_bonding", name: "Chemical Bonding, VSEPR Shapes & Intermolecular Forces", weight: 1.1, tags: ["AO1", "AO2"] },
          { id: "chem_states", name: "States of Matter & Ideal Gas Equation (PV=nRT)", weight: 1.0, tags: ["AO1"] },
          { id: "chem_energetics", name: "Chemical Energetics (Hess Law, Born-Haber Cycles, Entropy S, Gibbs Free Energy G)", weight: 1.4, tags: ["AO2", "AO3"] },
          { id: "chem_electro", name: "Electrochemistry (Standard Electrode Potentials E°, Nernst Equation, Electrolysis)", weight: 1.5, tags: ["AO2", "AO3"] },
          { id: "chem_equilibria", name: "Chemical Equilibria (Kc, Kp, Le Chatelier's Principle)", weight: 1.3, tags: ["AO2"] },
          { id: "chem_ionic_eq", name: "Ionic Equilibria (Buffer Solutions, Ksp, Titration Curves, pH)", weight: 1.4, tags: ["AO2", "AO3"] },
          { id: "chem_kinetics", name: "Reaction Kinetics (Rate Equations, Mechanisms, Catalysis, Arrhenius)", weight: 1.4, tags: ["AO2", "AO3"] }
        ]
      },
      {
        id: "chem_inorganic",
        name: "Inorganic Chemistry",
        category: "Inorganic Chemistry",
        topics: [
          { id: "chem_periodicity", name: "Periodicity (Period 3 Oxides & Chlorides, Atomic Radii trends)", weight: 1.1, tags: ["AO1", "AO2"] },
          { id: "chem_group2_17", name: "Group 2 & Group 17 Elements & Compounds", weight: 1.1, tags: ["AO1", "AO2"] },
          { id: "chem_transition", name: "Transition Elements (Complexes, Ligands, Variable Oxidation States, Colour)", weight: 1.3, tags: ["AO2", "AO3"] }
        ]
      },
      {
        id: "chem_organic",
        name: "Organic Chemistry & Mechanisms",
        category: "Organic Chemistry",
        topics: [
          { id: "chem_org_intro", name: "Intro to Organic Chem, Isomerism (Structural & Stereoisomerism Chirality)", weight: 1.1, tags: ["AO1", "AO2"] },
          { id: "chem_hydrocarbons", name: "Hydrocarbons (Alkanes, Alkenes, Electrophilic Addition, Free Radical Substitution)", weight: 1.2, tags: ["AO2"] },
          { id: "chem_arene", name: "Benzene & Arene Chemistry (Electrophilic Aromatic Substitution)", weight: 1.4, tags: ["AO2", "AO3"] },
          { id: "chem_halogen", name: "Halogen Derivatives (Nucleophilic Substitution SN1/SN2)", weight: 1.3, tags: ["AO2"] },
          { id: "chem_hydroxy", name: "Alcohols & Phenols (Acidity, Oxidation, Esterification)", weight: 1.3, tags: ["AO2"] },
          { id: "chem_carbonyl", name: "Aldehydes & Ketones (Nucleophilic Addition & Tri-iodomethane Test)", weight: 1.3, tags: ["AO2"] },
          { id: "chem_carboxylic", name: "Carboxylic Acids, Acyl Chlorides & Esters", weight: 1.3, tags: ["AO2"] },
          { id: "chem_nitrogen", name: "Nitrogen Compounds (Amines, Amides, Amino Acids, Peptides)", weight: 1.4, tags: ["AO2", "AO3"] },
          { id: "chem_synthesis", name: "Multi-Step Organic Elucidation & Elucidation Schemes", weight: 1.5, tags: ["AO3"] }
        ]
      }
    ],
    presets: [
      { id: "physical_core", name: "Energetics, Electrochemistry & Kinetics", topics: ["chem_energetics", "chem_electro", "chem_kinetics", "chem_ionic_eq"] },
      { id: "organic_mastery", name: "Organic Reaction Mechanisms & Elucidation", topics: ["chem_arene", "chem_halogen", "chem_hydroxy", "chem_carbonyl", "chem_synthesis"] },
      { id: "synoptic_chem", name: "Synoptic Physical + Inorganic + Organic", topics: ["chem_electro", "chem_transition", "chem_synthesis"] }
    ]
  }
};
