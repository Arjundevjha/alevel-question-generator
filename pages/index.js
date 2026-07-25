import React, { useState, useEffect } from "react";
import Head from "next/head";
import Navbar from "../components/Navbar";
import TopicSelector from "../components/TopicSelector";
import PaperConfigPanel from "../components/PaperConfigPanel";
import PaperViewer from "../components/PaperViewer";
import AiGrader from "../components/AiGrader";
import ApiKeyModal from "../components/ApiKeyModal";
import FormulaBooklet from "../components/FormulaBooklet";
import { SYLLABUS_DATA } from "../lib/syllabusData";
import { calculateDifficulty } from "../lib/difficultyScaler";
import { generateQuestionPaper } from "../lib/gemini";
import { BookOpen, Sparkles, AlertCircle, History, Trash2, ArrowRight } from "lucide-react";

export default function Home() {
  const [subjectKey, setSubjectKey] = useState("math");
  const [activeTab, setActiveTab] = useState("builder"); // 'builder' | 'viewer' | 'grader'
  const [selectedTopicIds, setSelectedTopicIds] = useState([]);
  const [manualDifficulty, setManualDifficulty] = useState("auto");
  const [paperType, setPaperType] = useState("Paper 1");
  const [targetMarks, setTargetMarks] = useState(50);

  const [apiKey, setApiKey] = useState("");
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [isFormulaBookletOpen, setIsFormulaBookletOpen] = useState(false);

  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState(null);
  const [currentPaper, setCurrentPaper] = useState(null);
  const [savedPapers, setSavedPapers] = useState([]);

  // Load API Key & saved papers from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedKey = localStorage.getItem("GEMINI_API_KEY");
      if (storedKey) setApiKey(storedKey);

      const storedPapers = localStorage.getItem("GCE_ALEVEL_PAPERS");
      if (storedPapers) {
        try {
          setSavedPapers(JSON.parse(storedPapers));
        } catch (e) {}
      }
    }
  }, []);

  const handleSaveApiKey = (newKey) => {
    setApiKey(newKey);
    if (typeof window !== "undefined") {
      localStorage.setItem("GEMINI_API_KEY", newKey);
    }
  };

  const currentSubjectData = SYLLABUS_DATA[subjectKey];

  // Reset selected topics when switching subject
  const handleSubjectChange = (newSubjectKey) => {
    setSubjectKey(newSubjectKey);
    setSelectedTopicIds([]);
    setGenerationError(null);
  };

  // Toggle single topic selection
  const handleToggleTopic = (topicId) => {
    setSelectedTopicIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  // Preset topic package selection
  const handleSelectPreset = (presetTopicIds) => {
    setSelectedTopicIds(presetTopicIds);
  };

  const handleClearAllTopics = () => {
    setSelectedTopicIds([]);
  };

  const handleSelectAllTopics = () => {
    const allIds = currentSubjectData.sections.flatMap((s) => s.topics.map((t) => t.id));
    setSelectedTopicIds(allIds);
  };

  // Trigger question paper generation
  const handleGeneratePaper = async () => {
    if (!apiKey) {
      setIsApiKeyModalOpen(true);
      return;
    }
    if (selectedTopicIds.length === 0) {
      setGenerationError("Please select at least one syllabus topic before generating.");
      return;
    }

    setIsGenerating(true);
    setGenerationError(null);

    // Map selected IDs to topic objects
    const allTopics = currentSubjectData.sections.flatMap((s) => s.topics);
    const selectedTopics = allTopics.filter((t) => selectedTopicIds.includes(t.id));
    const difficultyConfig = calculateDifficulty(selectedTopicIds.length, manualDifficulty);

    try {
      const paper = await generateQuestionPaper({
        subject: currentSubjectData,
        selectedTopics,
        paperType,
        targetMarks,
        difficultyConfig,
        apiKey
      });

      setCurrentPaper(paper);

      // Save to paper history
      const updatedHistory = [paper, ...savedPapers].slice(0, 10); // Keep last 10
      setSavedPapers(updatedHistory);
      if (typeof window !== "undefined") {
        localStorage.setItem("GCE_ALEVEL_PAPERS", JSON.stringify(updatedHistory));
      }

      // Switch to Exam Viewer tab automatically
      setActiveTab("viewer");
    } catch (err) {
      setGenerationError(err.message || "An unexpected error occurred during paper generation.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDeletePaperHistory = (idx) => {
    const updated = savedPapers.filter((_, i) => i !== idx);
    setSavedPapers(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("GCE_ALEVEL_PAPERS", JSON.stringify(updated));
    }
  };

  return (
    <>
      <Head>
        <title>GCE A-Level H2 Question Paper Generator & AI Grader</title>
        <meta
          name="description"
          content="Official Singapore SEAB GCE A-Level H2 Mathematics, Physics, and Chemistry Question Paper Generator & Vision AI Grader powered by Gemini API."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
        {/* Navigation Bar */}
        <Navbar
          selectedSubject={subjectKey}
          onSelectSubject={handleSubjectChange}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          hasApiKey={!!apiKey}
          onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
        />

        {/* Main Content Area */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-6 space-y-6">
          {/* Quick Info & Formula Booklet Trigger Banner */}
          <div className="no-print bg-gradient-to-r from-blue-900/30 via-indigo-900/30 to-purple-900/30 border border-indigo-500/20 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
            <div className="flex items-center space-x-3 text-xs">
              <div className={`px-2.5 py-1 rounded-lg font-bold ${currentSubjectData.badgeColor}`}>
                {currentSubjectData.code}
              </div>
              <p className="text-slate-300">
                <strong className="text-white">{currentSubjectData.title}:</strong> {currentSubjectData.description}
              </p>
            </div>

            <button
              onClick={() => setIsFormulaBookletOpen(true)}
              className="px-3.5 py-1.5 text-xs font-semibold text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 rounded-xl transition-all flex items-center space-x-1.5 shrink-0"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Open Data Booklet / MF26 Reference</span>
            </button>
          </div>

          {/* TAB 1: Paper Builder */}
          {activeTab === "builder" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <TopicSelector
                subjectData={currentSubjectData}
                selectedTopicIds={selectedTopicIds}
                onToggleTopic={handleToggleTopic}
                onSelectPreset={handleSelectPreset}
                onClearAll={handleClearAllTopics}
                onSelectAll={handleSelectAllTopics}
              />

              <PaperConfigPanel
                selectedTopicCount={selectedTopicIds.length}
                manualDifficulty={manualDifficulty}
                onChangeManualDifficulty={setManualDifficulty}
                paperType={paperType}
                onChangePaperType={setPaperType}
                targetMarks={targetMarks}
                onChangeTargetMarks={setTargetMarks}
                onGeneratePaper={handleGeneratePaper}
                isGenerating={isGenerating}
                hasApiKey={!!apiKey}
                onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
              />

              {generationError && (
                <div className="p-4 bg-rose-500/10 border border-rose-500/30 text-rose-300 rounded-2xl text-xs flex items-start space-x-2.5">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{generationError}</span>
                </div>
              )}

              {/* Saved Papers History Drawer */}
              {savedPapers.length > 0 && (
                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                      <History className="w-4 h-4 text-indigo-400" />
                      <span>Recently Generated Exam Papers ({savedPapers.length})</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {savedPapers.map((p, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 hover:border-indigo-500/40 transition-all flex flex-col justify-between space-y-3 group"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                              {p.subjectCode} • {p.paperType}
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">{p.totalMarks} Marks</span>
                          </div>
                          <h4 className="text-xs font-bold text-slate-200 group-hover:text-white line-clamp-1">
                            {p.paperTitle}
                          </h4>
                          <p className="text-[10px] text-slate-400">
                            {p.questions?.length} Questions • {p.difficultyLabel}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                          <button
                            onClick={() => {
                              setCurrentPaper(p);
                              setActiveTab("viewer");
                            }}
                            className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center space-x-1"
                          >
                            <span>Open Paper</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => handleDeletePaperHistory(idx)}
                            className="text-slate-500 hover:text-rose-400 p-1 rounded hover:bg-rose-500/10 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Exam Viewer */}
          {activeTab === "viewer" && (
            <div className="animate-in fade-in duration-200">
              <PaperViewer paper={currentPaper} onBackToBuilder={() => setActiveTab("builder")} />
            </div>
          )}

          {/* TAB 3: AI Vision Grader */}
          {activeTab === "grader" && (
            <div className="animate-in fade-in duration-200">
              <AiGrader
                currentPaper={currentPaper}
                savedPapers={savedPapers}
                apiKey={apiKey}
                onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
              />
            </div>
          )}
        </main>

        {/* Modals & Reference Booklets */}
        <ApiKeyModal
          isOpen={isApiKeyModalOpen}
          onClose={() => setIsApiKeyModalOpen(false)}
          apiKey={apiKey}
          onSaveApiKey={handleSaveApiKey}
        />

        <FormulaBooklet
          isOpen={isFormulaBookletOpen}
          onClose={() => setIsFormulaBookletOpen(false)}
          initialSubject={subjectKey}
        />

        {/* Footer */}
        <footer className="no-print border-t border-slate-800/80 py-6 text-center text-xs text-slate-500 bg-slate-950">
          <p>© 2026 Singapore GCE A-Level H2 Mathematics, Physics & Chemistry Question Paper Generator & AI Grader</p>
        </footer>
      </div>
    </>
  );
}
