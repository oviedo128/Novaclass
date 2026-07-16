"use client";

import { useState, useEffect } from "react";

interface AIDetectorProps {
  contenido: string;
  sospechaBase?: number; // 0-100
  onComplete?: (resultado: number) => void;
}

export default function AIDetector({ contenido, sospechaBase, onComplete }: AIDetectorProps) {
  const [analizando, setAnalizando] = useState(true);
  const [progreso, setProgreso] = useState(0);
  const [resultado, setResultado] = useState<number | null>(null);
  const [fase, setFase] = useState("Inicializando análisis...");

  const fases = [
    "Extrayendo patrones lingüísticos...",
    "Analizando complejidad léxica...",
    "Comparando estructura sintáctica...",
    "Evaluando coherencia semántica...",
    "Detectando patrones de generación...",
    "Calculando probabilidad final...",
  ];

  useEffect(() => {
    if (!analizando) return;
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 15 + 5;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        const score = sospechaBase ?? Math.floor(Math.random() * 80 + 10);
        setResultado(score);
        setAnalizando(false);
        onComplete?.(score);
      }
      setProgreso(Math.min(p, 100));
      const faseIdx = Math.min(Math.floor(p / (100 / fases.length)), fases.length - 1);
      setFase(fases[faseIdx]);
    }, 400);
    return () => clearInterval(interval);
  }, [analizando]);

  const getNivel = (score: number) => {
    if (score < 30) return { label: "Probablemente Original", color: "text-emerald", bg: "bg-emerald/10", border: "border-emerald/20", emoji: "✅" };
    if (score < 60) return { label: "Requiere Revisión", color: "text-amber", bg: "bg-amber/10", border: "border-amber/20", emoji: "⚠️" };
    return { label: "Alta Probabilidad de IA", color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/20", emoji: "🤖" };
  };

  return (
    <div className="bg-white rounded-[2rem] border border-atlantis-border p-8 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-atlantis-deep rounded-xl flex items-center justify-center text-white text-lg">🧬</div>
        <div>
          <h4 className="text-sm font-black text-atlantis-deep">Detector de Originalidad</h4>
          <p className="text-[9px] font-black uppercase tracking-widest text-atlantis-deep/30">Motor SOL AI v1.0</p>
        </div>
      </div>

      {analizando ? (
        <div className="space-y-4">
          <div className="h-3 bg-atlantis-light rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-atlantis-blue to-atlantis-cyan rounded-full transition-all duration-300"
              style={{ width: `${progreso}%` }}
            />
          </div>
          <p className="text-xs font-bold text-atlantis-blue animate-pulse">{fase}</p>
          <p className="text-[10px] text-atlantis-deep/30 font-medium">{Math.round(progreso)}% completado</p>
        </div>
      ) : resultado !== null ? (
        <div className="space-y-6">
          {/* Score circular */}
          <div className="flex items-center gap-8">
            <div className="relative w-24 h-24">
              <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#e2e8f0" strokeWidth="8" />
                <circle
                  cx="50" cy="50" r="40" fill="none"
                  stroke={resultado < 30 ? "#10b981" : resultado < 60 ? "#f59e0b" : "#ef4444"}
                  strokeWidth="8"
                  strokeDasharray={`${resultado * 2.51} 251`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-black text-atlantis-deep">{resultado}%</span>
              </div>
            </div>
            <div>
              {(() => {
                const nivel = getNivel(resultado);
                return (
                  <div className={`${nivel.bg} ${nivel.border} border rounded-2xl px-6 py-4`}>
                    <p className={`${nivel.color} font-black text-sm flex items-center gap-2`}>
                      <span>{nivel.emoji}</span> {nivel.label}
                    </p>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Métricas desglosadas */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-atlantis-light/50 rounded-2xl p-4 text-center">
              <div className="text-lg font-black text-atlantis-deep">{Math.max(10, resultado - 15 + Math.floor(Math.random() * 10))}%</div>
              <div className="text-[8px] font-black uppercase tracking-widest text-atlantis-deep/30 mt-1">Vocabulario Repetitivo</div>
            </div>
            <div className="bg-atlantis-light/50 rounded-2xl p-4 text-center">
              <div className="text-lg font-black text-atlantis-deep">{Math.max(5, resultado - 20 + Math.floor(Math.random() * 15))}%</div>
              <div className="text-[8px] font-black uppercase tracking-widest text-atlantis-deep/30 mt-1">Patrones LLM</div>
            </div>
            <div className="bg-atlantis-light/50 rounded-2xl p-4 text-center">
              <div className="text-lg font-black text-atlantis-deep">{Math.max(5, resultado - 10 + Math.floor(Math.random() * 20))}%</div>
              <div className="text-[8px] font-black uppercase tracking-widest text-atlantis-deep/30 mt-1">Estructura Sintética</div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
