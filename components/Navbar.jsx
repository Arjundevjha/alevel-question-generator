import React from "react";
import { Calculator, Zap, FlaskConical, Key, FileText, CheckCircle2, AlertTriangle, BookOpen, UploadCloud, Sparkles } from "lucide-react";
import { SYLLABUS_DATA } from "../lib/syllabusData";

export default function Navbar({
  selectedSubject,
  onSelectSubject,
  activeTab,
  onSelectTab,
  hasApiKey,
  onOpenApiKeyModal
}) {
  const subjects = [
    { key: "math", icon: Calculator, label: "H2 Math (9758)", color: "text-blue-400" },
    { key: "physics", icon: Zap, label: "H2 Physics (9749)", color: "text-amber-400" },
    { key: "chem", icon: FlaskConical, label: "H2 Chem (9729)", color: "text-emerald-400" }
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-4 lg:px-8 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand & Subject Selector */}
        <div className="flex items-center space-x-4 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 p-0.5 shadow-lg shadow-indigo-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-base font-bold tracking-tight text-white">GCE A-Level H2</h1>
                <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  SEAB 2026
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">Question Paper Generator & AI Grader</p>
            </div>
          </div>

          {/* Mobile Subject Switcher */}
          <div className="flex md:hidden items-center bg-slate-900/80 border border-slate-800 p-1 rounded-xl">
            {subjects.map((sub) => {
              const Icon = sub.icon;
              const isSelected = selectedSubject === sub.key;
              return (
                <button
                  key={sub.key}
                  onClick={() => onSelectSubject(sub.key)}
                  className={`p-1.5 rounded-lg transition-all ${
                    isSelected ? "bg-slate-800 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"
                  }`}
                  title={sub.label}
                >
                  <Icon className={`w-4 h-4 ${isSelected ? sub.color : ""}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Subject Switches */}
        <div className="hidden md:flex items-center bg-slate-900/90 border border-slate-800 p-1 rounded-xl shadow-inner">
          {subjects.map((sub) => {
            const Icon = sub.icon;
            const isSelected = selectedSubject === sub.key;
            return (
              <button
                key={sub.key}
                onClick={() => onSelectSubject(sub.key)}
                className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  isSelected
                    ? "bg-slate-800 text-white shadow border border-slate-700/60"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? sub.color : ""}`} />
                <span>{sub.label}</span>
              </button>
            );
          })}
        </div>

        {/* Navigation Tabs & API Key Status */}
        <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-end">
          <nav className="flex items-center space-x-1 bg-slate-900/60 p-1 rounded-xl border border-slate-800/80">
            <button
              onClick={() => onSelectTab("builder")}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === "builder"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Paper Builder</span>
            </button>
            <button
              onClick={() => onSelectTab("viewer")}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === "viewer"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Exam Viewer</span>
            </button>
            <button
              onClick={() => onSelectTab("grader")}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === "grader"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <UploadCloud className="w-3.5 h-3.5" />
              <span>AI Vision Grader</span>
            </button>
          </nav>

          <button
            onClick={onOpenApiKeyModal}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
              hasApiKey
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20"
                : "bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20 animate-pulse"
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{hasApiKey ? "Gemini Key Ready" : "Set API Key"}</span>
            {hasApiKey ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
