import React, { useState } from "react";
import { Search, CheckSquare, Square, Sparkles, Filter, Info, BookCheck } from "lucide-react";

export default function TopicSelector({
  subjectData,
  selectedTopicIds,
  onToggleTopic,
  onSelectPreset,
  onClearAll,
  onSelectAll
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategoryFilter, setActiveCategoryFilter] = useState("all");

  const categories = Array.from(new Set(subjectData.sections.map((s) => s.category)));

  // Filter sections and topics based on search & category
  const filteredSections = subjectData.sections
    .map((section) => {
      if (activeCategoryFilter !== "all" && section.category !== activeCategoryFilter) {
        return null;
      }
      const matchingTopics = section.topics.filter(
        (t) =>
          t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          t.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      if (matchingTopics.length === 0) return null;
      return { ...section, topics: matchingTopics };
    })
    .filter(Boolean);

  const totalTopicsInSubject = subjectData.sections.reduce((acc, s) => acc + s.topics.length, 0);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
      {/* Header & Quick Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <BookCheck className="w-5 h-5 text-blue-400" />
            <h2 className="text-lg font-bold text-white tracking-tight">Syllabus Topic Selection</h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
              {selectedTopicIds.length} / {totalTopicsInSubject} Selected
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Select 1 or more topics. Question difficulty and synoptic depth scale automatically.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onSelectAll}
            className="px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700/80 rounded-xl border border-slate-700 transition-colors"
          >
            Select All
          </button>
          <button
            onClick={onClearAll}
            className="px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-slate-200 bg-slate-800/60 hover:bg-slate-800 rounded-xl border border-slate-800 transition-colors"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Preset Packages */}
      {subjectData.presets && subjectData.presets.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center space-x-1.5 text-xs font-semibold text-slate-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Recommended Exam Presets:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {subjectData.presets.map((preset) => (
              <button
                key={preset.id}
                onClick={() => onSelectPreset(preset.topics)}
                className="px-3 py-1.5 text-xs font-medium bg-slate-800/80 hover:bg-indigo-600/20 hover:border-indigo-500/40 text-slate-200 hover:text-indigo-300 rounded-xl border border-slate-700/80 transition-all flex items-center space-x-1.5"
              >
                <span>{preset.name}</span>
                <span className="text-[10px] text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded-md">
                  {preset.topics.length} Topics
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Search & Category Filter */}
      <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search topics (e.g., Calculus, Vectors, Kinetics, Quantum)..."
            className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
          />
        </div>

        <div className="flex items-center space-x-1 overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={() => setActiveCategoryFilter("all")}
            className={`px-3 py-1.5 text-xs font-medium rounded-xl whitespace-nowrap transition-colors ${
              activeCategoryFilter === "all"
                ? "bg-blue-600 text-white"
                : "bg-slate-800/60 text-slate-400 hover:text-slate-200"
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategoryFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-xl whitespace-nowrap transition-colors ${
                activeCategoryFilter === cat
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800/60 text-slate-400 hover:text-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Topics Tree */}
      <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1 custom-scrollbar">
        {filteredSections.length === 0 ? (
          <div className="p-8 text-center bg-slate-950/40 rounded-xl border border-slate-800 text-slate-400 text-xs">
            No topics matching "{searchTerm}". Try clearing your search term.
          </div>
        ) : (
          filteredSections.map((section) => (
            <div key={section.id} className="bg-slate-950/50 border border-slate-800/80 rounded-xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  <span>{section.name}</span>
                </h3>
                <span className="text-[10px] text-slate-400 font-medium px-2 py-0.5 bg-slate-900 rounded-md border border-slate-800">
                  {section.category}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {section.topics.map((topic) => {
                  const isChecked = selectedTopicIds.includes(topic.id);
                  return (
                    <div
                      key={topic.id}
                      onClick={() => onToggleTopic(topic.id)}
                      className={`flex items-start space-x-2.5 p-2.5 rounded-xl border cursor-pointer transition-all select-none ${
                        isChecked
                          ? "bg-blue-500/10 border-blue-500/40 text-white"
                          : "bg-slate-900/60 hover:bg-slate-800/60 border-slate-800 text-slate-300"
                      }`}
                    >
                      <button className="mt-0.5 shrink-0 text-blue-400">
                        {isChecked ? <CheckSquare className="w-4 h-4 text-blue-400" /> : <Square className="w-4 h-4 text-slate-600" />}
                      </button>

                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium leading-snug">{topic.name}</div>
                        <div className="flex items-center space-x-1.5 mt-1">
                          {topic.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 border border-slate-700/60"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
