import React, { useState } from "react";
import { UploadCloud, FileImage, Camera, CheckCircle, AlertTriangle, Sparkles, Award, FileText, ChevronDown, RefreshCw, BarChart2 } from "lucide-react";
import { gradeAnswerSheet } from "../lib/gemini";

export default function AiGrader({
  currentPaper,
  savedPapers = [],
  apiKey,
  onOpenApiKeyModal
}) {
  const [selectedPaper, setSelectedPaper] = useState(currentPaper || savedPapers[0] || null);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [isGrading, setIsGrading] = useState(false);
  const [gradeResult, setGradeResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImages((prev) => [
          ...prev,
          {
            name: file.name,
            mimeType: file.type || "image/jpeg",
            data: event.target.result
          }
        ]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveImage = (index) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleRunGrader = async () => {
    if (!apiKey) {
      onOpenApiKeyModal();
      return;
    }
    if (!selectedPaper) {
      setErrorMessage("Please select a Question Paper to grade against.");
      return;
    }
    if (uploadedImages.length === 0) {
      setErrorMessage("Please upload at least one scanned answer sheet image/photo.");
      return;
    }

    setIsGrading(true);
    setErrorMessage(null);
    setGradeResult(null);

    try {
      const result = await gradeAnswerSheet({
        questionPaper: selectedPaper,
        imagesBase64: uploadedImages,
        apiKey
      });

      setGradeResult(result);
    } catch (err) {
      setErrorMessage(`AI Vision Grading Error: ${err.message}`);
    } finally {
      setIsGrading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl">
              <UploadCloud className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">AI Multimodal Vision Answer Grader</h2>
          </div>
          <p className="text-xs text-slate-400">
            Upload student handwritten answer sheet photos/scans. Gemini Vision API evaluates working line-by-line against GCE A-Level mark schemes.
          </p>
        </div>

        {selectedPaper && (
          <div className="px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs flex items-center space-x-2 text-slate-300">
            <FileText className="w-4 h-4 text-blue-400" />
            <div>
              <span className="text-[10px] text-slate-400 block font-mono">ACTIVE MARK SCHEME:</span>
              <span className="font-semibold text-white">{selectedPaper.paperTitle}</span>
            </div>
          </div>
        )}
      </div>

      {/* Main Grid: Upload & Setup Card vs Result Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Upload & Setup (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Question Paper Selector */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
              1. Select Target Question Paper
            </label>
            {savedPapers.length > 0 || currentPaper ? (
              <select
                value={selectedPaper?.paperTitle || ""}
                onChange={(e) => {
                  const p = [...(currentPaper ? [currentPaper] : []), ...savedPapers].find(
                    (item) => item.paperTitle === e.target.value
                  );
                  setSelectedPaper(p || null);
                }}
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                {currentPaper && <option value={currentPaper.paperTitle}>[Current Generated Paper] {currentPaper.paperTitle}</option>}
                {savedPapers.map((p, idx) => (
                  <option key={idx} value={p.paperTitle}>
                    {p.paperTitle} ({p.totalMarks} M)
                  </option>
                ))}
              </select>
            ) : (
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-300 rounded-xl text-xs">
                No generated papers found. Generate a question paper first in the Paper Builder tab!
              </div>
            )}
          </div>

          {/* Answer Sheet Image Uploader */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
              2. Upload Student Scanned Answer Sheets
            </label>

            <div className="border-2 border-dashed border-slate-700/80 hover:border-indigo-500/60 rounded-2xl p-6 text-center space-y-3 bg-slate-950/40 hover:bg-slate-950/80 transition-all cursor-pointer relative">
              <input
                type="file"
                multiple
                accept="image/*,.pdf"
                onChange={handleFileUpload}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              />
              <div className="w-12 h-12 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-2xl flex items-center justify-center mx-auto">
                <FileImage className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-200">Drag & Drop Scans or Click to Browse</p>
                <p className="text-[11px] text-slate-400">Supports JPG, PNG, WEBP images of handwritten work</p>
              </div>
            </div>

            {/* Uploaded Thumbnails */}
            {uploadedImages.length > 0 && (
              <div className="space-y-2 pt-2">
                <span className="text-xs font-medium text-slate-300">Uploaded Pages ({uploadedImages.length}):</span>
                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                  {uploadedImages.map((img, idx) => (
                    <div
                      key={idx}
                      className="relative group bg-slate-950 border border-slate-800 rounded-xl p-2 flex items-center space-x-2"
                    >
                      <img src={img.data} alt={img.name} className="w-10 h-10 object-cover rounded-lg border border-slate-800" />
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-medium text-slate-300 truncate">{img.name}</p>
                        <p className="text-[9px] text-slate-500">Page {idx + 1}</p>
                      </div>
                      <button
                        onClick={() => handleRemoveImage(idx)}
                        className="text-slate-500 hover:text-rose-400 text-xs font-bold px-1.5 py-0.5 rounded hover:bg-rose-500/10"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {errorMessage && (
              <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs rounded-xl flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              onClick={handleRunGrader}
              disabled={isGrading || uploadedImages.length === 0 || !selectedPaper}
              className={`w-full py-3 px-4 rounded-xl font-bold text-xs text-white flex items-center justify-center space-x-2 shadow-lg transition-all ${
                uploadedImages.length === 0 || !selectedPaper
                  ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"
                  : isGrading
                  ? "bg-indigo-700 cursor-wait animate-pulse shadow-indigo-600/30"
                  : "bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-indigo-600/30"
              }`}
            >
              {isGrading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>Gemini AI Vision Grading Student Work...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Grade Student Answer Sheet with Gemini</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: AI Grader Report Card (7 cols) */}
        <div className="lg:col-span-7">
          {!gradeResult ? (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-4 h-full flex flex-col justify-center items-center">
              <BarChart2 className="w-12 h-12 text-slate-700 mx-auto" />
              <h3 className="text-base font-bold text-white">AI Vision Grader Standby</h3>
              <p className="text-xs text-slate-400 max-w-sm">
                Upload student answer sheet scans and select a GCE A-Level paper to receive line-by-line mark allocations and feedback.
              </p>
            </div>
          ) : (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6 animate-in fade-in duration-300">
              {/* Score Header Card */}
              <div className="flex flex-col sm:flex-row items-center justify-between p-5 bg-slate-950 border border-slate-800 rounded-2xl gap-4">
                <div className="space-y-1 text-center sm:text-left">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">GCE A-Level AI Evaluation</span>
                  <h3 className="text-xl font-bold text-white">{gradeResult.studentName || "Student Performance Report"}</h3>
                  <p className="text-xs text-slate-400 max-w-md">{gradeResult.examinerSummary}</p>
                </div>

                <div className="flex items-center space-x-4 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  <div className="text-center">
                    <span className="text-xs text-slate-400 block font-mono">MARKS</span>
                    <span className="text-2xl font-black text-white font-mono">
                      {gradeResult.overallScore} <span className="text-xs text-slate-400 font-normal">/ {gradeResult.maxMarks}</span>
                    </span>
                  </div>
                  <div className="w-px h-8 bg-slate-800" />
                  <div className="text-center">
                    <span className="text-xs text-slate-400 block font-mono">GRADE</span>
                    <span
                      className={`text-2xl font-black font-mono px-3 py-0.5 rounded-lg ${
                        gradeResult.grade === "A"
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                          : gradeResult.grade === "B"
                          ? "bg-blue-500/20 text-blue-400 border border-blue-500/40"
                          : gradeResult.grade === "C"
                          ? "bg-amber-500/20 text-amber-400 border border-amber-500/40"
                          : "bg-rose-500/20 text-rose-400 border border-rose-500/40"
                      }`}
                    >
                      {gradeResult.grade}
                    </span>
                  </div>
                </div>
              </div>

              {/* Strengths & Improvement Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl space-y-2">
                  <div className="font-bold text-emerald-300 flex items-center space-x-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>Demonstrated Strengths</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-slate-300 text-[11px]">
                    {gradeResult.strengths?.map((str, idx) => (
                      <li key={idx}>{str}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 bg-amber-500/10 border border-amber-500/20 rounded-xl space-y-2">
                  <div className="font-bold text-amber-300 flex items-center space-x-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    <span>Areas for Revision</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-slate-300 text-[11px]">
                    {gradeResult.areasForImprovement?.map((area, idx) => (
                      <li key={idx}>{area}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Question Evaluations */}
              <div className="space-y-4 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Part-by-Part Mark Allocations:</h4>

                <div className="space-y-3">
                  {gradeResult.questionEvaluations?.map((qEval) => (
                    <div key={qEval.questionNumber} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                      <div className="font-bold text-sm text-white flex items-center justify-between border-b border-slate-800 pb-2">
                        <span>Question {qEval.questionNumber}</span>
                      </div>

                      <div className="space-y-3">
                        {qEval.partsEvaluated?.map((pEval, pIdx) => (
                          <div key={pIdx} className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-xs text-blue-400 font-mono">{pEval.partLabel}</span>
                              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-200">
                                {pEval.awardedMarks} / {pEval.maxMarks} Marks
                              </span>
                            </div>

                            <div className="text-xs text-slate-300 space-y-1">
                              <div className="font-mono text-[11px] bg-slate-950 p-2 rounded border border-slate-800 whitespace-pre-wrap text-slate-300">
                                {pEval.markBreakdown}
                              </div>
                              {pEval.constructiveFeedback && (
                                <p className="text-[11px] text-amber-300/90 italic pt-1">
                                  💡 <strong>Examiner Feedback:</strong> {pEval.constructiveFeedback}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
