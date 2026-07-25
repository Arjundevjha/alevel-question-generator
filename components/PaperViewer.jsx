import React, { useState, useEffect, useRef } from "react";
import { Printer, Download, Eye, EyeOff, BookOpen, CheckCircle, HelpCircle, ArrowLeft, RefreshCw, FileText } from "lucide-react";
import katex from "katex";
import "katex/dist/katex.min.css";

// Helper component to render KaTeX math safely in strings
export function MathText({ text }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !text) return;

    // Split text by display math ($$...$$) and inline math ($...$)
    const regex = /(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g;
    const parts = text.split(regex);

    containerRef.current.innerHTML = "";

    parts.forEach((part) => {
      if (part.startsWith("$$") && part.endsWith("$$")) {
        const math = part.slice(2, -2);
        const span = document.createElement("div");
        span.className = "my-2 text-center overflow-x-auto py-1";
        try {
          katex.render(math, span, { displayMode: true, throwOnError: false });
        } catch (e) {
          span.textContent = math;
        }
        containerRef.current.appendChild(span);
      } else if (part.startsWith("$") && part.endsWith("$")) {
        const math = part.slice(1, -1);
        const span = document.createElement("span");
        try {
          katex.render(math, span, { displayMode: false, throwOnError: false });
        } catch (e) {
          span.textContent = math;
        }
        containerRef.current.appendChild(span);
      } else {
        const textSpan = document.createElement("span");
        textSpan.innerText = part;
        containerRef.current.appendChild(textSpan);
      }
    });
  }, [text]);

  return <div ref={containerRef} className="inline leading-relaxed" />;
}

export default function PaperViewer({ paper, onBackToBuilder }) {
  const [showMarkScheme, setShowMarkScheme] = useState(false);

  if (!paper) {
    return (
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-4">
        <BookOpen className="w-12 h-12 text-slate-600 mx-auto" />
        <h3 className="text-lg font-bold text-white">No Exam Paper Generated Yet</h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Select syllabus topics in the Paper Builder and click "Generate Official SEAB GCE A-Level Question Paper".
        </p>
        <button
          onClick={onBackToBuilder}
          className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors inline-flex items-center space-x-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Go to Paper Builder</span>
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="no-print flex flex-col sm:flex-row items-center justify-between bg-slate-900 border border-slate-800 p-4 rounded-2xl gap-3 shadow-lg">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBackToBuilder}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 transition-colors"
            title="Back to Builder"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-sm font-bold text-white">{paper.paperTitle}</h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {paper.totalMarks} Marks
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {paper.paperType} • {paper.duration} • Difficulty: {paper.difficultyLabel}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowMarkScheme(!showMarkScheme)}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl border transition-all flex items-center space-x-1.5 ${
              showMarkScheme
                ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                : "bg-slate-800 hover:bg-slate-700/80 border-slate-700 text-slate-200"
            }`}
          >
            {showMarkScheme ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{showMarkScheme ? "Hide Mark Scheme" : "Show Mark Scheme"}</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-4 py-2 text-xs font-bold text-slate-950 bg-white hover:bg-slate-100 rounded-xl shadow transition-colors flex items-center space-x-1.5"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Export PDF</span>
          </button>
        </div>
      </div>

      {/* SEAB Official Printable Exam Paper Document */}
      <div className="print-document bg-white text-slate-950 p-8 sm:p-12 rounded-2xl shadow-2xl border border-slate-200 max-w-4xl mx-auto font-serif space-y-8">
        {/* SEAB Official Header */}
        <div className="border-b-2 border-slate-950 pb-6 text-center space-y-3">
          <div className="flex justify-between text-xs font-mono font-bold text-slate-800 uppercase tracking-widest border-b border-slate-300 pb-2">
            <span>CANDIDATE NAME: ____________________________</span>
            <span>INDEX NO: ____________</span>
          </div>

          <div className="space-y-1 pt-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight uppercase font-sans">
              SINGAPORE-CAMBRIDGE GCE A-LEVEL EXAMINATION
            </h1>
            <h2 className="text-lg font-bold uppercase font-sans text-slate-800">{paper.paperTitle}</h2>
            <div className="flex justify-center space-x-6 text-xs font-sans font-semibold text-slate-700 pt-1">
              <span>Syllabus Code: {paper.subjectCode}</span>
              <span>Paper: {paper.paperType}</span>
              <span>Duration: {paper.duration}</span>
              <span>Total: {paper.totalMarks} Marks</span>
            </div>
          </div>
        </div>

        {/* Instructions to Candidates */}
        <div className="bg-slate-50 border border-slate-300 p-4 rounded-lg space-y-2 text-xs font-sans">
          <div className="font-bold text-slate-900 uppercase tracking-wider">Instructions to Candidates:</div>
          <ol className="list-disc list-inside space-y-1 text-slate-700">
            {paper.instructions?.map((inst, idx) => (
              <li key={idx}>{inst}</li>
            ))}
          </ol>
        </div>

        {/* Question Items */}
        <div className="space-y-8 font-sans">
          {paper.questions?.map((q) => (
            <div key={q.number} className="space-y-4 pt-4 border-t border-slate-200 first:border-t-0 first:pt-0">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-base text-slate-900 font-serif">Question {q.number}</span>
                  {q.topicsCovered && (
                    <div className="flex flex-wrap gap-1">
                      {q.topicsCovered.map((topic, i) => (
                        <span
                          key={i}
                          className="no-print text-[10px] font-sans bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-200"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <span className="font-mono text-xs font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                  [{q.totalMarks} Marks]
                </span>
              </div>

              {/* Context text */}
              {q.context && (
                <div className="text-sm leading-relaxed text-slate-800 italic bg-slate-50/60 p-3 rounded-lg border border-slate-200/80">
                  <MathText text={q.context} />
                </div>
              )}

              {/* Diagram if available */}
              {q.hasDiagram && q.svgDiagram && (
                <div
                  className="my-4 p-4 border border-slate-300 rounded-xl bg-white flex justify-center items-center overflow-x-auto shadow-sm"
                  dangerouslySetInnerHTML={{ __html: q.svgDiagram }}
                />
              )}

              {/* Sub-parts */}
              <div className="space-y-4 pl-2 sm:pl-4">
                {q.parts?.map((part, pIdx) => (
                  <div key={pIdx} className="space-y-2">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start space-x-2 text-sm text-slate-900 leading-relaxed flex-1">
                        <span className="font-bold font-mono text-slate-800 shrink-0">{part.partLabel}</span>
                        <div>
                          <MathText text={part.text} />
                        </div>
                      </div>
                      <span className="font-mono text-xs font-bold text-slate-700 shrink-0">[{part.marks}]</span>
                    </div>

                    {/* Optional Solution / Mark Scheme display */}
                    {showMarkScheme && part.markScheme && (
                      <div className="ml-6 p-3 bg-emerald-50 border-l-4 border-emerald-500 rounded-r-lg text-xs font-mono text-emerald-950 space-y-1 animate-in fade-in duration-150">
                        <div className="font-bold text-emerald-800 uppercase flex items-center space-x-1">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600 inline" />
                          <span>Official SEAB Mark Scheme Solution:</span>
                        </div>
                        <div className="whitespace-pre-wrap leading-relaxed text-slate-800 font-sans">
                          <MathText text={part.markScheme} />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="pt-8 border-t border-slate-300 text-center font-mono text-xs text-slate-500 uppercase tracking-widest">
          [ END OF QUESTION PAPER ]
        </div>
      </div>
    </div>
  );
}
