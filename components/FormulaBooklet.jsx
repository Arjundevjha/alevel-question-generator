import React, { useState } from "react";
import { BookOpen, X, Calculator, Zap, FlaskConical } from "lucide-react";
import { MathText } from "./PaperViewer";

export default function FormulaBooklet({ isOpen, onClose, initialSubject = "math" }) {
  const [activeTab, setActiveTab] = useState(initialSubject);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl text-slate-100 max-h-[85vh] flex flex-col">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-200 p-1 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">GCE A-Level Data Booklet Reference</h3>
            <p className="text-xs text-slate-400">Official SEAB Formula Sheet & Physical Constants Quick Reference</p>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex space-x-2 border-b border-slate-800 pb-3 mb-4">
          <button
            onClick={() => setActiveTab("math")}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "math" ? "bg-blue-600 text-white" : "bg-slate-800/60 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>MF26 H2 Math</span>
          </button>
          <button
            onClick={() => setActiveTab("physics")}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "physics" ? "bg-amber-600 text-white" : "bg-slate-800/60 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>H2 Physics Constants</span>
          </button>
          <button
            onClick={() => setActiveTab("chem")}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "chem" ? "bg-emerald-600 text-white" : "bg-slate-800/60 text-slate-400 hover:text-slate-200"
            }`}
          >
            <FlaskConical className="w-4 h-4" />
            <span>H2 Chem Data</span>
          </button>
        </div>

        {/* Booklet Content */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 text-xs text-slate-300 font-mono">
          {activeTab === "math" && (
            <div className="space-y-4">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="font-bold text-blue-400 font-sans text-sm">1. Maclaurin Series Expansions</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-200">
                  <div><MathText text="$e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots$" /></div>
                  <div><MathText text="$\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots$" /></div>
                  <div><MathText text="$\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \dots$" /></div>
                  <div><MathText text="$\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \dots$" /></div>
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="font-bold text-blue-400 font-sans text-sm">2. Standard Integrals</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-200">
                  <div><MathText text="$\int \frac{1}{a^2 + x^2}\mathrm{d}x = \frac{1}{a}\arctan\left(\frac{x}{a}\right) + c$" /></div>
                  <div><MathText text="$\int \frac{1}{\sqrt{a^2 - x^2}}\mathrm{d}x = \arcsin\left(\frac{x}{a}\right) + c$" /></div>
                  <div><MathText text="$\int \frac{f'(x)}{f(x)}\mathrm{d}x = \ln|f(x)| + c$" /></div>
                  <div><MathText text="$\int u \frac{\mathrm{d}v}{\mathrm{d}x}\mathrm{d}x = uv - \int v \frac{\mathrm{d}u}{\mathrm{d}x}\mathrm{d}x$" /></div>
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="font-bold text-blue-400 font-sans text-sm">3. Probability & Vectors</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-200">
                  <div><MathText text="$P(A \cup B) = P(A) + P(B) - P(A \cap B)$" /></div>
                  <div><MathText text="$Z = \frac{X - \mu}{\sigma} \sim N(0, 1)$" /></div>
                  <div><MathText text="$\mathbf{a} \cdot \mathbf{b} = |\mathbf{a}||\mathbf{b}|\cos\theta$" /></div>
                  <div><MathText text="$|\mathbf{a} \times \mathbf{b}| = |\mathbf{a}||\mathbf{b}|\sin\theta$" /></div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "physics" && (
            <div className="space-y-4">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="font-bold text-amber-400 font-sans text-sm">1. Physical Constants</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-200">
                  <div><MathText text="Speed of light $c = 3.00 \times 10^8 \text{ m s}^{-1}$" /></div>
                  <div><MathText text="Elementary charge $e = 1.60 \times 10^{-19} \text{ C}$" /></div>
                  <div><MathText text="Planck constant $h = 6.63 \times 10^{-34} \text{ J s}$" /></div>
                  <div><MathText text="Acceleration of free fall $g = 9.81 \text{ m s}^{-2}$" /></div>
                  <div><MathText text="Avogadro constant $N_A = 6.02 \times 10^{23} \text{ mol}^{-1}$" /></div>
                  <div><MathText text="Gravitational constant $G = 6.67 \times 10^{-11} \text{ N m}^2\text{ kg}^{-2}$" /></div>
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="font-bold text-amber-400 font-sans text-sm">2. Core Physics Equations</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-200">
                  <div><MathText text="Gravitational force: $F = \frac{G M m}{r^2}$" /></div>
                  <div><MathText text="SHM Period: $T = 2\pi\sqrt{\frac{m}{k}}$" /></div>
                  <div><MathText text="First Law Thermo: $\Delta U = q + w$" /></div>
                  <div><MathText text="Faraday's Law: $E = -\frac{\mathrm{d}\Phi}{\mathrm{d}t}$" /></div>
                  <div><MathText text="Photoelectric Effect: $hf = \Phi + \frac{1}{2}mv_{\max}^2$" /></div>
                  <div><MathText text="Radioactive Decay: $N = N_0 e^{-\lambda t}$" /></div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "chem" && (
            <div className="space-y-4">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="font-bold text-emerald-400 font-sans text-sm">1. Physical Chemistry Equations</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-200">
                  <div><MathText text="Ideal Gas: $PV = nRT$ ($R = 8.31 \text{ J K}^{-1}\text{mol}^{-1}$)" /></div>
                  <div><MathText text="Gibbs Free Energy: $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$" /></div>
                  <div><MathText text="Cell Potential: $E^\circ_{\text{cell}} = E^\circ_{\text{reduction}} - E^\circ_{\text{oxidation}}$" /></div>
                  <div><MathText text="Buffer pH: $\text{pH} = \text{p}K_a + \log\left(\frac{[\text{A}^-]}{[\text{HA}]}\right)$" /></div>
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="font-bold text-emerald-400 font-sans text-sm">2. Common Organic Test Reagents</div>
                <div className="space-y-1 text-slate-200">
                  <div>• 2,4-DNPH: Orange precipitate for Aldehydes & Ketones</div>
                  <div>• Fehling's / Tollens' Reagent: Red ppt / Silver mirror for Aldehydes only</div>
                  <div>• Alkaline <MathText text="$\text{I}_2(\text{aq})$" />: Yellow <MathText text="$\text{CHI}_3$" /> ppt for <MathText text="$\text{CH}_3\text{CO}-$" /> or <MathText text="$\text{CH}_3\text{CH(OH)}-$" /></div>
                  <div>• Neutral <MathText text="$\text{FeCl}_3$" />: Violet complex with Phenol</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
