import React, { useState } from "react";
import { BookOpen, X, Calculator, Zap, FlaskConical, Search, FileText } from "lucide-react";
import { MathText } from "./PaperViewer";

export default function FormulaBooklet({ isOpen, onClose, initialSubject = "math" }) {
  const [activeTab, setActiveTab] = useState(initialSubject);
  const [filterText, setFilterText] = useState("");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl text-slate-100 max-h-[90vh] flex flex-col">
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
            <h3 className="text-lg font-bold text-white tracking-tight">Official GCE A-Level SEAB Data Booklet Reference</h3>
            <p className="text-xs text-slate-400">Complete, authentic formula sheets & constants for H2 Math (MF26), H2 Physics & H2 Chemistry</p>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between border-b border-slate-800 pb-3 mb-4 gap-3">
          <div className="flex space-x-2">
            <button
              onClick={() => setActiveTab("math")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "math" ? "bg-blue-600 text-white shadow-md shadow-blue-600/30" : "bg-slate-800/60 text-slate-400 hover:text-slate-200"
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span>MF26 H2 Math (9758)</span>
            </button>
            <button
              onClick={() => setActiveTab("physics")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "physics" ? "bg-amber-600 text-white shadow-md shadow-amber-600/30" : "bg-slate-800/60 text-slate-400 hover:text-slate-200"
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>H2 Physics (9749)</span>
            </button>
            <button
              onClick={() => setActiveTab("chem")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "chem" ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30" : "bg-slate-800/60 text-slate-400 hover:text-slate-200"
              }`}
            >
              <FlaskConical className="w-4 h-4" />
              <span>H2 Chemistry (9729)</span>
            </button>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Search formulas / constants..."
              className="bg-slate-950 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-all w-full sm:w-48"
            />
          </div>
        </div>

        {/* Booklet Content Container */}
        <div className="flex-1 overflow-y-auto space-y-5 pr-2 custom-scrollbar text-xs text-slate-300 font-mono">
          {/* ========================================================================= */}
          {/* H2 MATHEMATICS (MF26) BOOKLET */}
          {/* ========================================================================= */}
          {activeTab === "math" && (
            <div className="space-y-4">
              <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-300 font-sans text-xs">
                <strong>MF26 Formula Booklet:</strong> Formulae and Statistical Tables for GCE A-Level H2 Mathematics (Syllabus 9758).
              </div>

              {/* Maclaurin Series */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5">
                <h4 className="font-bold text-blue-400 font-sans text-sm flex items-center justify-between">
                  <span>1. Maclaurin Series Expansions</span>
                  <span className="text-[10px] font-mono text-slate-500">MF26 Sec 1</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-200">
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="$e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots + \frac{x^r}{r!} + \dots$ (for all $x$)" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="$\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots + (-1)^r \frac{x^{2r+1}}{(2r+1)!} + \dots$ (for all $x$)" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="$\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \dots + (-1)^r \frac{x^{2r}}{(2r)!} + \dots$ (for all $x$)" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="$\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \dots + (-1)^{r-1} \frac{x^r}{r} + \dots$ ($-1 < x \le 1$)" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="$(1+x)^n = 1 + nx + \frac{n(n-1)}{2!}x^2 + \dots + \frac{n(n-1)\dots(n-r+1)}{r!}x^r + \dots$ ($|x| < 1$)" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="$\tan x = x + \frac{1}{3}x^3 + \frac{2}{15}x^5 + \dots$ ($|x| < \frac{\pi}{2}$)" />
                  </div>
                </div>
              </div>

              {/* Trigonometric Identities */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5">
                <h4 className="font-bold text-blue-400 font-sans text-sm flex items-center justify-between">
                  <span>2. Trigonometric Formulae & Factor Formulas</span>
                  <span className="text-[10px] font-mono text-slate-500">MF26 Sec 2</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-200">
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="$\sin(A \pm B) = \sin A \cos B \pm \cos A \sin B$" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="$\cos(A \pm B) = \cos A \cos B \mp \sin A \sin B$" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="$\tan(A \pm B) = \frac{\tan A \pm \tan B}{1 \mp \tan A \tan B}$" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="$\sin P + \sin Q = 2 \sin\left(\frac{P+Q}{2}\right) \cos\left(\frac{P-Q}{2}\right)$" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="$\sin P - \sin Q = 2 \cos\left(\frac{P+Q}{2}\right) \sin\left(\frac{P-Q}{2}\right)$" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="$\cos P + \cos Q = 2 \cos\left(\frac{P+Q}{2}\right) \cos\left(\frac{P-Q}{2}\right)$" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800 col-span-1 md:col-span-2">
                    <MathText text="$\cos P - \cos Q = -2 \sin\left(\frac{P+Q}{2}\right) \sin\left(\frac{P-Q}{2}\right)$" />
                  </div>
                </div>
              </div>

              {/* Standard Integrals */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5">
                <h4 className="font-bold text-blue-400 font-sans text-sm flex items-center justify-between">
                  <span>3. Standard Integrals</span>
                  <span className="text-[10px] font-mono text-slate-500">MF26 Sec 3</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-200">
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="$\int \frac{1}{a^2 + x^2} \mathrm{d}x = \frac{1}{a}\arctan\left(\frac{x}{a}\right) + c$" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="$\int \frac{1}{\sqrt{a^2 - x^2}} \mathrm{d}x = \arcsin\left(\frac{x}{a}\right) + c$ ($|x| < a$)" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="$\int \frac{1}{x^2 - a^2} \mathrm{d}x = \frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right| + c$ ($|x| > a$)" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="$\int \frac{1}{a^2 - x^2} \mathrm{d}x = \frac{1}{2a}\ln\left|\frac{a+x}{a-x}\right| + c$ ($|x| < a$)" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="$\int \sec x \mathrm{d}x = \ln|\sec x + \tan x| + c$" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="$\int \operatorname{cosec} x \mathrm{d}x = -\ln|\operatorname{cosec} x + \cot x| + c$" />
                  </div>
                </div>
              </div>

              {/* Vectors & Geometry */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5">
                <h4 className="font-bold text-blue-400 font-sans text-sm flex items-center justify-between">
                  <span>4. Vectors & 3D Analytical Geometry</span>
                  <span className="text-[10px] font-mono text-slate-500">MF26 Sec 4</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-200">
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="Distance from $P(\mathbf{p})$ to line $\mathbf{r} = \mathbf{a} + \lambda\mathbf{b}$: $d = \frac{|(\mathbf{p}-\mathbf{a}) \times \mathbf{b}|}{|\mathbf{b}|}$" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="Distance from $P(\mathbf{p})$ to plane $\mathbf{r} \cdot \mathbf{n} = d$: $d = \frac{|\mathbf{p} \cdot \mathbf{n} - d|}{|\mathbf{n}|}$" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800 col-span-1 md:col-span-2">
                    <MathText text="Area of triangle $ABC$: $\frac{1}{2}|(\mathbf{b}-\mathbf{a}) \times (\mathbf{c}-\mathbf{a})|$" />
                  </div>
                </div>
              </div>

              {/* Probability & Statistics */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5">
                <h4 className="font-bold text-blue-400 font-sans text-sm flex items-center justify-between">
                  <span>5. Probability & Statistical Inference</span>
                  <span className="text-[10px] font-mono text-slate-500">MF26 Sec 5</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-200">
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="Unbiased Variance Estimator: $s^2 = \frac{1}{n-1}\sum (x - \bar{x})^2$" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="Pooled Variance: $s_p^2 = \frac{(n_x-1)s_x^2 + (n_y-1)s_y^2}{n_x + n_y - 2}$" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="PMCC $r = \frac{\sum (x-\bar{x})(y-\bar{y})}{\sqrt{\sum(x-\bar{x})^2 \sum(y-\bar{y})^2}}$" />
                  </div>
                  <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <MathText text="Regression line $y - \bar{y} = b(x - \bar{x})$, $b = \frac{\sum(x-\bar{x})(y-\bar{y})}{\sum(x-\bar{x})^2}$" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* H2 PHYSICS (9749) BOOKLET */}
          {/* ========================================================================= */}
          {activeTab === "physics" && (
            <div className="space-y-4">
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-300 font-sans text-xs">
                <strong>H2 Physics Data & Formulae:</strong> Official SEAB constants and equations for H2 Physics (Syllabus 9749).
              </div>

              {/* Physical Constants */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5">
                <h4 className="font-bold text-amber-400 font-sans text-sm flex items-center justify-between">
                  <span>1. Physical Constants & Data</span>
                  <span className="text-[10px] font-mono text-slate-500">SEAB 9749 Data</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-200">
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Speed of light in free space: $c = 3.00 \times 10^8 \text{ m s}^{-1}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Permittivity of free space: $\varepsilon_0 = 8.85 \times 10^{-12} \text{ F m}^{-1}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Coulomb constant: $\frac{1}{4\pi\varepsilon_0} = 8.99 \times 10^9 \text{ m F}^{-1}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Permeability of free space: $\mu_0 = 4\pi \times 10^{-7} \text{ H m}^{-1}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Elementary charge: $e = 1.60 \times 10^{-19} \text{ C}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Planck constant: $h = 6.63 \times 10^{-34} \text{ J s}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Unified atomic mass unit: $1\text{ u} = 1.66 \times 10^{-27} \text{ kg}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Rest mass of electron: $m_e = 9.11 \times 10^{-31} \text{ kg}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Rest mass of proton: $m_p = 1.67 \times 10^{-27} \text{ kg}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Molar gas constant: $R = 8.31 \text{ J K}^{-1}\text{mol}^{-1}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Avogadro constant: $N_A = 6.02 \times 10^{23} \text{ mol}^{-1}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Boltzmann constant: $k = 1.38 \times 10^{-23} \text{ J K}^{-1}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Gravitational constant: $G = 6.67 \times 10^{-11} \text{ N m}^2\text{kg}^{-2}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Acceleration of free fall: $g = 9.81 \text{ m s}^{-2}$" /></div>
                </div>
              </div>

              {/* Core Physics Formulae */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5">
                <h4 className="font-bold text-amber-400 font-sans text-sm flex items-center justify-between">
                  <span>2. Core Physics Equations & Relationships</span>
                  <span className="text-[10px] font-mono text-slate-500">SEAB 9749 Formulae</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-200">
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Kinematics: $s = ut + \frac{1}{2}at^2, v^2 = u^2 + 2as$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Hydrostatic Pressure: $p = \rho g h$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Gravitational Potential: $\phi = -\frac{GM}{r}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Ideal Gas Pressure: $p = \frac{1}{3}\frac{Nm}{V}\langle c^2 \rangle$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Mean Kinetic Energy: $E_k = \frac{3}{2}kT = \frac{3}{2}\frac{RT}{N_A}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="SHM Acceleration: $a = -\omega^2 x, v = \pm \omega\sqrt{x_0^2 - x^2}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Diffraction Grating: $d \sin \theta = n\lambda$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Electric Potential: $V = \frac{Q}{4\pi\varepsilon_0 r}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="D.C. Circuits: $I = nAvq, R = \frac{\rho L}{A}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Alternating Current: $I_{\text{rms}} = \frac{I_0}{\sqrt{2}}, V_{\text{rms}} = \frac{V_0}{\sqrt{2}}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Photoelectric Effect: $hf = \Phi + \frac{1}{2} m v_{\max}^2$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Radioactive Decay: $N = N_0 e^{-\lambda t}, t_{1/2} = \frac{\ln 2}{\lambda}$" /></div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* H2 CHEMISTRY (9729) BOOKLET */}
          {/* ========================================================================= */}
          {activeTab === "chem" && (
            <div className="space-y-4">
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-300 font-sans text-xs">
                <strong>H2 Chemistry Data Booklet:</strong> Standard electrode reduction potentials ($E^\circ$), IR absorption frequencies & constants for H2 Chemistry (Syllabus 9729).
              </div>

              {/* Physical Constants */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5">
                <h4 className="font-bold text-emerald-400 font-sans text-sm flex items-center justify-between">
                  <span>1. Physical Constants & Data</span>
                  <span className="text-[10px] font-mono text-slate-500">SEAB 9729 Data</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-200">
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Molar gas constant: $R = 8.31 \text{ J K}^{-1}\text{mol}^{-1}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Avogadro constant: $N_A = 6.02 \times 10^{23} \text{ mol}^{-1}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Faraday constant: $F = 9.65 \times 10^4 \text{ C mol}^{-1}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="Ionic product of water: $K_w = 1.00 \times 10^{-14} \text{ mol}^2\text{dm}^{-6}$ ($298\text{ K}$)" /></div>
                </div>
              </div>

              {/* Standard Electrode Potentials Table */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5">
                <h4 className="font-bold text-emerald-400 font-sans text-sm flex items-center justify-between">
                  <span>2. Standard Electrode (Reduction) Potentials $E^\circ$ at $298\text{ K}$</span>
                  <span className="text-[10px] font-mono text-slate-500">SEAB 9729 $E^\circ$ Table</span>
                </h4>
                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="grid grid-cols-12 bg-slate-900 p-2 rounded-t-lg font-bold text-slate-300 border-b border-slate-800">
                    <div className="col-span-9">Electrode Reaction (Reduction)</div>
                    <div className="col-span-3 text-right">$E^\circ$ / V</div>
                  </div>
                  <div className="grid grid-cols-12 bg-slate-950 p-2 border-b border-slate-900 text-slate-200">
                    <div className="col-span-9"><MathText text="$\text{F}_2 + 2\text{e}^- \rightleftharpoons 2\text{F}^-$" /></div>
                    <div className="col-span-3 text-right font-bold text-emerald-400">+2.87</div>
                  </div>
                  <div className="grid grid-cols-12 bg-slate-950 p-2 border-b border-slate-900 text-slate-200">
                    <div className="col-span-9"><MathText text="$\text{S}_2\text{O}_8^{2-} + 2\text{e}^- \rightleftharpoons 2\text{SO}_4^{2-}$" /></div>
                    <div className="col-span-3 text-right font-bold text-emerald-400">+2.01</div>
                  </div>
                  <div className="grid grid-cols-12 bg-slate-950 p-2 border-b border-slate-900 text-slate-200">
                    <div className="col-span-9"><MathText text="$\text{MnO}_4^- + 8\text{H}^+ + 5\text{e}^- \rightleftharpoons \text{Mn}^{2+} + 4\text{H}_2\text{O}$" /></div>
                    <div className="col-span-3 text-right font-bold text-emerald-400">+1.52</div>
                  </div>
                  <div className="grid grid-cols-12 bg-slate-950 p-2 border-b border-slate-900 text-slate-200">
                    <div className="col-span-9"><MathText text="$\text{Cl}_2 + 2\text{e}^- \rightleftharpoons 2\text{Cl}^-$" /></div>
                    <div className="col-span-3 text-right font-bold text-emerald-400">+1.36</div>
                  </div>
                  <div className="grid grid-cols-12 bg-slate-950 p-2 border-b border-slate-900 text-slate-200">
                    <div className="col-span-9"><MathText text="$\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6\text{e}^- \rightleftharpoons 2\text{Cr}^{3+} + 7\text{H}_2\text{O}$" /></div>
                    <div className="col-span-3 text-right font-bold text-emerald-400">+1.33</div>
                  </div>
                  <div className="grid grid-cols-12 bg-slate-950 p-2 border-b border-slate-900 text-slate-200">
                    <div className="col-span-9"><MathText text="$\text{O}_2 + 4\text{H}^+ + 4\text{e}^- \rightleftharpoons 2\text{H}_2\text{O}$" /></div>
                    <div className="col-span-3 text-right font-bold text-emerald-400">+1.23</div>
                  </div>
                  <div className="grid grid-cols-12 bg-slate-950 p-2 border-b border-slate-900 text-slate-200">
                    <div className="col-span-9"><MathText text="$\text{Br}_2 + 2\text{e}^- \rightleftharpoons 2\text{Br}^-$" /></div>
                    <div className="col-span-3 text-right font-bold text-emerald-400">+1.07</div>
                  </div>
                  <div className="grid grid-cols-12 bg-slate-950 p-2 border-b border-slate-900 text-slate-200">
                    <div className="col-span-9"><MathText text="$\text{Ag}^+ + \text{e}^- \rightleftharpoons \text{Ag}$" /></div>
                    <div className="col-span-3 text-right font-bold text-emerald-400">+0.80</div>
                  </div>
                  <div className="grid grid-cols-12 bg-slate-950 p-2 border-b border-slate-900 text-slate-200">
                    <div className="col-span-9"><MathText text="$\text{Fe}^{3+} + \text{e}^- \rightleftharpoons \text{Fe}^{2+}$" /></div>
                    <div className="col-span-3 text-right font-bold text-emerald-400">+0.77</div>
                  </div>
                  <div className="grid grid-cols-12 bg-slate-950 p-2 border-b border-slate-900 text-slate-200">
                    <div className="col-span-9"><MathText text="$\text{I}_2 + 2\text{e}^- \rightleftharpoons 2\text{I}^-$" /></div>
                    <div className="col-span-3 text-right font-bold text-emerald-400">+0.54</div>
                  </div>
                  <div className="grid grid-cols-12 bg-slate-950 p-2 border-b border-slate-900 text-slate-200">
                    <div className="col-span-9"><MathText text="$\text{Cu}^{2+} + 2\text{e}^- \rightleftharpoons \text{Cu}$" /></div>
                    <div className="col-span-3 text-right font-bold text-emerald-400">+0.34</div>
                  </div>
                  <div className="grid grid-cols-12 bg-slate-950 p-2 border-b border-slate-900 text-slate-200 font-bold bg-slate-900/60">
                    <div className="col-span-9"><MathText text="$2\text{H}^+ + 2\text{e}^- \rightleftharpoons \text{H}_2$ (Standard Hydrogen Electrode)" /></div>
                    <div className="col-span-3 text-right text-slate-100">0.00</div>
                  </div>
                  <div className="grid grid-cols-12 bg-slate-950 p-2 border-b border-slate-900 text-slate-200">
                    <div className="col-span-9"><MathText text="$\text{Fe}^{2+} + 2\text{e}^- \rightleftharpoons \text{Fe}$" /></div>
                    <div className="col-span-3 text-right font-bold text-rose-400">-0.44</div>
                  </div>
                  <div className="grid grid-cols-12 bg-slate-950 p-2 border-b border-slate-900 text-slate-200">
                    <div className="col-span-9"><MathText text="$\text{Zn}^{2+} + 2\text{e}^- \rightleftharpoons \text{Zn}$" /></div>
                    <div className="col-span-3 text-right font-bold text-rose-400">-0.76</div>
                  </div>
                  <div className="grid grid-cols-12 bg-slate-950 p-2 border-b border-slate-900 text-slate-200">
                    <div className="col-span-9"><MathText text="$\text{Al}^{3+} + 3\text{e}^- \rightleftharpoons \text{Al}$" /></div>
                    <div className="col-span-3 text-right font-bold text-rose-400">-1.66</div>
                  </div>
                  <div className="grid grid-cols-12 bg-slate-950 p-2 border-b border-slate-900 text-slate-200">
                    <div className="col-span-9"><MathText text="$\text{Mg}^{2+} + 2\text{e}^- \rightleftharpoons \text{Mg}$" /></div>
                    <div className="col-span-3 text-right font-bold text-rose-400">-2.38</div>
                  </div>
                  <div className="grid grid-cols-12 bg-slate-950 p-2 rounded-b-lg text-slate-200">
                    <div className="col-span-9"><MathText text="$\text{Na}^+ + \text{e}^- \rightleftharpoons \text{Na}$" /></div>
                    <div className="col-span-3 text-right font-bold text-rose-400">-2.71</div>
                  </div>
                </div>
              </div>

              {/* Characteristic IR Frequencies */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2.5">
                <h4 className="font-bold text-emerald-400 font-sans text-sm flex items-center justify-between">
                  <span>3. Characteristic Infra-Red (IR) Absorption Frequencies</span>
                  <span className="text-[10px] font-mono text-slate-500">SEAB IR Table</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-200">
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="$\text{C}-\text{H}$ (alkane): $2850-2950\text{ cm}^{-1}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="$\text{O}-\text{H}$ (alcohol, H-bonded): $3200-3600\text{ cm}^{-1}$ (broad)" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="$\text{O}-\text{H}$ (carboxylic acid): $2500-3000\text{ cm}^{-1}$ (very broad)" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="$\text{N}-\text{H}$ (amine/amide): $3300-3500\text{ cm}^{-1}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="$\text{C}=\text{O}$ (aldehyde, ketone, acid, ester): $1680-1750\text{ cm}^{-1}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="$\text{C}=\text{C}$ (alkene): $1620-1680\text{ cm}^{-1}$" /></div>
                  <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800"><MathText text="$\text{C}\equiv\text{N}$ (nitrile): $2200-2250\text{ cm}^{-1}$" /></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
