/**
 * Gemini API Client for GCE A-Level Question Generation and AI Vision Answer Grading
 * Features: Multi-Model Fallback Pool, Exponential Backoff & Rate Limit Resilience
 */

// Priority fallback model pool using verified v1beta model identifiers
export const GEMINI_MODEL_POOL = [
  "gemini-2.5-flash",
  "gemini-2.0-flash",
  "gemini-1.5-flash",
  "gemini-1.5-flash-8b",
  "gemini-1.5-pro-latest"
];

// Helper delay with random jitter
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms + Math.random() * 500));

/**
 * Call Gemini API with automatic exponential backoff retries and model pool failover
 */
export async function callGeminiApi({
  apiKey,
  prompt,
  images = [],
  responseSchema = null,
  preferredModel = "auto",
  maxRetries = 3
}) {
  if (!apiKey) {
    throw new Error("Gemini API Key is missing. Please enter your API key in the top navigation bar.");
  }

  // Determine candidate models list
  const modelsToTry = preferredModel === "auto" || !preferredModel
    ? GEMINI_MODEL_POOL
    : [preferredModel, ...GEMINI_MODEL_POOL.filter((m) => m !== preferredModel)];

  let lastError = null;

  // Try candidate models in order
  for (const model of modelsToTry) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const contentsParts = [{ text: prompt }];

    // Add image parts if available (base64 data)
    for (const img of images) {
      contentsParts.push({
        inlineData: {
          mimeType: img.mimeType || "image/jpeg",
          data: img.data.replace(/^data:image\/\w+;base64,/, "")
        }
      });
    }

    const requestBody = {
      contents: [{ parts: contentsParts }],
      generationConfig: {
        temperature: 0.4,
        topP: 0.95,
        maxOutputTokens: 8192,
        responseMimeType: "application/json"
      }
    };

    if (responseSchema) {
      requestBody.generationConfig.responseSchema = responseSchema;
    }

    // Attempt request with exponential backoff retries on the current model
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(requestBody)
        });

        if (!res.ok) {
          const errorData = await res.json().catch(() => ({}));
          const message = errorData.error?.message || `HTTP status ${res.status}`;
          
          // If model is not found (404), immediately break to try next model in pool without retrying 404
          if (res.status === 404 || message.toLowerCase().includes("not found")) {
            lastError = new Error(`Model ${model} not available: ${message}`);
            break;
          }

          const isHighDemandOrRateLimit =
            res.status === 429 ||
            res.status === 503 ||
            res.status === 500 ||
            message.toLowerCase().includes("high demand") ||
            message.toLowerCase().includes("quota") ||
            message.toLowerCase().includes("rate limit") ||
            message.toLowerCase().includes("overloaded");

          if (isHighDemandOrRateLimit) {
            // If rate limited or high demand, attempt backoff sleep before retry
            if (attempt < maxRetries) {
              const backoffMs = Math.pow(2, attempt) * 1500;
              await sleep(backoffMs);
              continue;
            }
          }
          throw new Error(message);
        }

        const data = await res.json();
        const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!rawText) {
          throw new Error("Gemini API returned an empty response.");
        }

        try {
          return JSON.parse(rawText);
        } catch (err) {
          const jsonMatch = rawText.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
          if (jsonMatch) {
            return JSON.parse(jsonMatch[1]);
          }
          throw new Error("Failed to parse JSON response from Gemini API: " + err.message);
        }
      } catch (err) {
        lastError = err;
        const msg = err.message || "";
        
        // If 404 or not found, skip directly to next model
        if (msg.toLowerCase().includes("not found")) {
          break;
        }

        const isRetryable =
          msg.toLowerCase().includes("high demand") ||
          msg.toLowerCase().includes("rate limit") ||
          msg.toLowerCase().includes("503") ||
          msg.toLowerCase().includes("429") ||
          msg.toLowerCase().includes("overloaded");

        if (isRetryable && attempt < maxRetries) {
          const backoffMs = Math.pow(2, attempt) * 1500;
          await sleep(backoffMs);
        } else {
          // If retries exhausted on this model, break out to try next fallback model
          break;
        }
      }
    }
  }

  throw new Error(
    `Gemini API Request Failed across all fallback models: ${lastError?.message || "High demand / Rate limit exceeded"}`
  );
}

/**
 * Generate Question Paper for H2 Math, Physics or Chem
 */
export async function generateQuestionPaper({
  subject,
  selectedTopics,
  paperType = "Paper 1",
  targetMarks = 50,
  difficultyConfig,
  apiKey,
  preferredModel = "auto"
}) {
  const prompt = `
You are a senior Singapore GCE A-Level Examiner creating an official SEAB GCE A-Level Examination Paper for ${subject.title} (Syllabus ${subject.code}).

TARGET PARAMETERS:
- Subject: ${subject.title} (Code: ${subject.code})
- Selected Syllabus Topics: ${selectedTopics.map((t) => t.name).join("; ")}
- Paper Format: ${paperType}
- Target Total Marks: ${targetMarks} Marks
- Target Difficulty Level: Level ${difficultyConfig.level}/5 (${difficultyConfig.label})
- Synoptic Tier: ${difficultyConfig.synopticTier}
- Target Cognitive Balance: ${difficultyConfig.aoDistribution}

SPECIAL STYLING & FORMATTING RULES:
1. MATHEMATICAL SYMBOLS & EQUATIONS:
   - ALL math equations, symbols, matrices, calculus terms, vectors, and chemical formulas MUST be written in LaTeX surrounded by single dollar signs for inline math (e.g. $f(x) = \\int x^2 \\mathrm{d}x$) or double dollar signs for display math (e.g. $$\\frac{\\mathrm{d}y}{\\mathrm{d}x} + P(x)y = Q(x)$$).
   - For Vectors, use bold notation or column vectors (e.g. $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ -2 \\\\ 3 \\end{pmatrix} + \\lambda \\begin{pmatrix} 4 \\\\ 0 \\\\ 5 \\end{pmatrix}$).
   - For Chemistry, render formulas and reactions cleanly with LaTeX (e.g. $\\mathrm{CH_3COOH + CH_3CH_2OH \\rightleftharpoons CH_3COOCH_2CH_3 + H_2O}$).

2. DIAGRAMS & ILLUSTRATIONS (For Physics, Chem, & Math geometry/curves):
   - If a question benefits from a diagram (e.g. SHM wave, D.C. circuit diagram, organic reaction pathway, 3D vector geometry, or chemical apparatus), set "hasDiagram": true AND supply valid, clean inline SVG code in "svgDiagram" string attribute!
   - SVG must have viewbox, clear stroke styling, responsive width="100%", height="200", dark/light friendly colors (e.g. stroke="#3b82f6" or "#38bdf8" or "#10b981", text fill="#cbd5e1" or "#1e293b").

3. MARK SCHEME RIGOR:
   - Provide precise SEAB mark scheme breakdown for EVERY sub-part:
     - [M1] Method marks for correct mathematical/physical approach.
     - [A1] Accuracy marks for correct simplified numerical or algebraic result.
     - [B1] Independent marks for state definitions or statements.
     - [E1] Explanation / reasoning marks.

4. DIFFICULTY SCALING LOGIC:
   - Since ${selectedTopics.length} topic(s) were selected, build synoptic questions linking concepts from these topics together where possible.

Return ONLY a valid JSON object matching this schema:
{
  "paperTitle": "SINGAPORE-CAMBRIDGE GCE A-LEVEL H2 ${subject.title.toUpperCase()} (SYLLABUS ${subject.code})",
  "subjectCode": "${subject.code}",
  "paperType": "${paperType}",
  "duration": "${targetMarks <= 40 ? "1 Hour 15 Minutes" : targetMarks <= 70 ? "2 Hours" : "3 Hours"}",
  "totalMarks": ${targetMarks},
  "difficultyLabel": "${difficultyConfig.label}",
  "instructions": [
    "Answer ALL questions.",
    "Give non-exact numerical answers correct to 3 significant figures, or 1 decimal place for angles in degrees.",
    "The use of an approved graphing calculator (GC) or scientific calculator is expected where appropriate."
  ],
  "questions": [
    {
      "number": 1,
      "context": "Context or intro paragraph with LaTeX math...",
      "topicsCovered": ["Topic Name"],
      "totalMarks": 10,
      "hasDiagram": true,
      "svgDiagram": "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 180' width='100%' height='180'>...</svg>",
      "parts": [
        {
          "partLabel": "(a)",
          "text": "Sub-part question text with $LaTeX$...",
          "marks": 4,
          "markScheme": "[M1] For differentiating using product rule: ...\\n[A1] For obtaining $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = ...$\\n[A1] Final answer $y = 3x + 2$."
        }
      ]
    }
  ]
}
`;

  return await callGeminiApi({
    apiKey,
    prompt,
    preferredModel
  });
}

/**
 * Grade Scanned Student Answer Sheet using Gemini Multimodal Vision API
 */
export async function gradeAnswerSheet({
  questionPaper,
  imagesBase64,
  apiKey,
  preferredModel = "auto"
}) {
  const prompt = `
You are an expert Chief Examiner for the Singapore GCE A-Level Examinations. 
Grade the attached student answer sheet photo(s)/scan(s) strictly against the provided GCE A-Level Question Paper and official Mark Scheme.

QUESTION PAPER & MARK SCHEME DATA:
${JSON.stringify(questionPaper, null, 2)}

GRADING INSTRUCTIONS:
1. Examine the image(s) carefully. Detect handwritten text, mathematical steps, chemical equations, diagrams, and calculations.
2. Evaluate each question part independently against the mark scheme ([M1], [A1], [B1], [E1] marks).
3. Award step-level marks accurately. Do NOT penalize carry-forward errors (Error Carried Forward / ECF) if the method remains correct!
4. Provide detailed constructive feedback explaining why marks were awarded or lost, and highlight key conceptual errors.
5. Calculate overall score, percentage, and assign Singapore GCE A-Level Grade boundaries:
   - A: >= 70%
   - B: 60% - 69%
   - C: 55% - 59%
   - D: 50% - 54%
   - E: 45% - 49%
   - U: < 45%

Return ONLY a valid JSON object matching this schema:
{
  "studentName": "Student Answer Sheet",
  "overallScore": 38,
  "maxMarks": 50,
  "percentage": 76.0,
  "grade": "A",
  "examinerSummary": "Strong algebraic manipulation in Calculus parts. Minor error in Vector scalar product sign.",
  "questionEvaluations": [
    {
      "questionNumber": 1,
      "partsEvaluated": [
        {
          "partLabel": "(a)",
          "maxMarks": 4,
          "awardedMarks": 3,
          "markBreakdown": "[M1] Awarded for correct application of chain rule.\\n[A1] Awarded for correct substitution.\\n[M1] Awarded for setting derivative to 0.\\n[A0] Lost final accuracy mark due to arithmetic error in computing $x = \\sqrt{3}$.",
          "studentWorkSummary": "Student correctly applied chain rule and set $f'(x) = 0$, but miscalculated final root.",
          "constructiveFeedback": "Be careful when evaluating $\\sqrt{12}/2$. Simplify step-by-step to avoid losing final accuracy mark A1."
        }
      ]
    }
  ],
  "strengths": [
    "Clear step-by-step mathematical working",
    "Proper application of GCE A-Level definitions"
  ],
  "areasForImprovement": [
    "Double check arithmetic simplification in final answers",
    "Ensure vectors carry proper direction arrows or bold notation"
  ]
}
`;

  return await callGeminiApi({
    apiKey,
    prompt,
    images: imagesBase64,
    preferredModel
  });
}
