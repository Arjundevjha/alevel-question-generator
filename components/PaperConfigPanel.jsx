import React from "react";
import { Sliders, Sparkles, AlertCircle, FileText, Layers, ShieldCheck, Gauge } from "lucide-react";
import { calculateDifficulty } from "../lib/difficultyScaler";

export default function PaperConfigPanel({
  selectedTopicCount,
  manualDifficulty,
  onChangeManualDifficulty,
  paperType,
  onChangePaperType,
  targetMarks,
  onChangeTargetMarks,
  onGeneratePaper,
  isGenerating,
  hasApiKey,
  onOpenApiKeyModal
}) {
  const difficultyInfo = calculateDifficulty(selectedTopicCount, manualDifficulty);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-5">
      <div className="flex items-center space-x-2 pb-3 border-b border-slate-800">
        <Sliders className="w-5 h-5 text-indigo-400" />
        <h2 className="text-lg font-bold text-white tracking-tight">Paper Configuration & Difficulty Meter</h2>
      </div>

      {/* Dynamic Difficulty Meter */}
      <div className={`p-4 rounded-xl border space-y-3 transition-all ${difficultyInfo.color}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Gauge className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Dynamic Difficulty Scaler</span>
          </div>
          <span className="text-sm font-mono font-bold tracking-widest">{difficultyInfo.stars}</span>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-sm font-bold">
            <span>{difficultyInfo.label}</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded bg-slate-900/80 border border-slate-700/60">
              {difficultyInfo.synopticTier}
            </span>
          </div>
          <p className="text-xs opacity-90 leading-relaxed">{difficultyInfo.description}</p>
        </div>

        <div className="pt-2 border-t border-slate-700/40 text-[11px] font-mono space-y-1 opacity-90">
          <div className="flex items-center justify-between">
            <span className="font-semibold">Cognitive Balance (AO Targets):</span>
          </div>
          <p>{difficultyInfo.aoDistribution}</p>
        </div>
      </div>

      {/* Manual Difficulty Override & Format Picker */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center justify-between">
            <span>Difficulty Mode</span>
            <span className="text-[10px] text-slate-400">Scaling Rule</span>
          </label>
          <select
            value={manualDifficulty}
            onChange={(e) => onChangeManualDifficulty(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="auto">⚡ Auto-Scale by Topic Count ({selectedTopicCount} topics)</option>
            <option value="basic">Basic / Foundational (Level 1)</option>
            <option value="standard">Standard GCE A-Level (Level 3)</option>
            <option value="advanced">Advanced Synoptic (Level 4)</option>
            <option value="distinction">Synoptic Distinction H3 (Level 5)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">Paper Format / Style</label>
          <select
            value={paperType}
            onChange={(e) => onChangePaperType(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="Paper 1">SEAB Paper 1 (Structured Core Questions)</option>
            <option value="Paper 2">SEAB Paper 2 (Sectional & Extended Synoptic)</option>
            <option value="Topical Drill">Topical Mastery Drill (Targeted Practice)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center justify-between">
            <span>Target Paper Marks</span>
            <span className="text-xs font-mono text-indigo-400 font-bold">{targetMarks} Marks</span>
          </label>
          <input
            type="range"
            min="20"
            max="100"
            step="5"
            value={targetMarks}
            onChange={(e) => onChangeTargetMarks(Number(e.target.value))}
            className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500 mt-2"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
            <span>20 M (Short)</span>
            <span>50 M (Mid)</span>
            <span>100 M (Full)</span>
          </div>
        </div>
      </div>

      {/* Generate CTA Button */}
      <div className="pt-2">
        {!hasApiKey ? (
          <div className="flex flex-col sm:flex-row items-center justify-between p-3.5 bg-amber-500/10 border border-amber-500/30 rounded-xl gap-3">
            <div className="flex items-center space-x-2 text-xs text-amber-300">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Gemini API Key is required to generate AI exam papers.</span>
            </div>
            <button
              onClick={onOpenApiKeyModal}
              className="px-4 py-1.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow transition-colors whitespace-nowrap"
            >
              Set API Key Now
            </button>
          </div>
        ) : (
          <button
            onClick={onGeneratePaper}
            disabled={isGenerating || selectedTopicCount === 0}
            className={`w-full py-3 px-6 rounded-xl font-bold text-sm text-white flex items-center justify-center space-x-2 shadow-lg transition-all ${
              selectedTopicCount === 0
                ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"
                : isGenerating
                ? "bg-indigo-700 cursor-wait animate-pulse shadow-indigo-600/30"
                : "bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:scale-[1.005]"
            }`}
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Generating SEAB GCE A-Level Question Paper with Gemini...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Generate Official SEAB GCE A-Level Question Paper</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
