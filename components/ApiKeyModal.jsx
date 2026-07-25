import React, { useState, useEffect } from "react";
import { Key, CheckCircle, AlertCircle, ExternalLink, X, ShieldCheck } from "lucide-react";

export default function ApiKeyModal({ isOpen, onClose, apiKey, onSaveApiKey }) {
  const [inputKey, setInputKey] = useState("");
  const [testing, setTesting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  useEffect(() => {
    setInputKey(apiKey || "");
    setStatusMessage(null);
  }, [apiKey, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!inputKey.trim()) {
      setStatusMessage({ type: "error", text: "Please enter a valid Gemini API key." });
      return;
    }
    onSaveApiKey(inputKey.trim());
    setStatusMessage({ type: "success", text: "Gemini API Key saved successfully to local browser storage!" });
    setTimeout(() => {
      onClose();
    }, 1200);
  };

  const handleTestKey = async () => {
    if (!inputKey.trim()) {
      setStatusMessage({ type: "error", text: "Please enter a key to test." });
      return;
    }
    setTesting(true);
    setStatusMessage(null);
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${inputKey.trim()}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: "Respond with JSON: {\"status\": \"ok\"}" }] }],
            generationConfig: { responseMimeType: "application/json" }
          })
        }
      );

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error?.message || `HTTP ${res.status}`);
      }

      setStatusMessage({ type: "success", text: "Connection successful! Gemini API Key is valid and active." });
    } catch (err) {
      setStatusMessage({ type: "error", text: `API Test Failed: ${err.message}` });
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl text-slate-100">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-200 p-1 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl">
            <Key className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-white">Gemini API Key Configuration</h3>
            <p className="text-xs text-slate-400">Required for GCE A-Level question generation & vision answer grading</p>
          </div>
        </div>

        <div className="space-y-4 my-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Google Gemini API Key
            </label>
            <div className="relative">
              <input
                type="password"
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full bg-slate-950 border border-slate-700/80 focus:border-blue-500 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-mono"
              />
            </div>
            <p className="mt-1.5 text-[11px] text-slate-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 inline" />
              Stored locally in your browser session. Built-in rate-limit auto-failover active.
            </p>
          </div>

          <div className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl text-xs text-slate-300 space-y-1.5">
            <div className="font-medium text-slate-200">Don't have a Gemini API key?</div>
            <p className="text-slate-400">You can create a free API key instantly in Google AI Studio.</p>
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-1 text-blue-400 hover:text-blue-300 font-medium hover:underline pt-1"
            >
              <span>Get Free Gemini API Key on Google AI Studio</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {statusMessage && (
            <div
              className={`p-3 rounded-xl border text-xs flex items-start space-x-2.5 ${
                statusMessage.type === "success"
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                  : "bg-rose-500/10 border-rose-500/30 text-rose-300"
              }`}
            >
              {statusMessage.type === "success" ? (
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              )}
              <span>{statusMessage.text}</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end space-x-3 pt-2 border-t border-slate-800">
          <button
            type="button"
            onClick={handleTestKey}
            disabled={testing}
            className="px-4 py-2 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700/80 rounded-xl border border-slate-700 transition-colors disabled:opacity-50"
          >
            {testing ? "Testing Connection..." : "Test Key"}
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2 text-xs font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl shadow-lg shadow-blue-500/25 transition-all"
          >
            Save API Key
          </button>
        </div>
      </div>
    </div>
  );
}
