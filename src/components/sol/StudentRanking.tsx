"use client";

import { Clase, getEstadisticasAlumno } from "@/lib/sol-store";
import { useState } from "react";

type SortKey = "nombre" | "promedio" | "entregas" | "ia";

export default function StudentRanking({ clase }: { clase: Clase }) {
  const [sortBy, setSortBy] = useState<SortKey>("promedio");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const alumnosConStats = clase.alumnos.map((a) => {
    const stats = getEstadisticasAlumno(clase, a.id);
    return { ...a, ...stats };
  });

  const sorted = [...alumnosConStats].sort((a, b) => {
    const dir = sortDir === "desc" ? -1 : 1;
    switch (sortBy) {
      case "nombre": return dir * a.nombre.localeCompare(b.nombre);
      case "promedio": return dir * (a.promedio - b.promedio);
      case "entregas": return dir * (a.entregadas - b.entregadas);
      case "ia": return dir * (a.iaPromedio - b.iaPromedio);
      default: return 0;
    }
  });

  const handleSort = (key: SortKey) => {
    if (sortBy === key) setSortDir(sortDir === "desc" ? "asc" : "desc");
    else { setSortBy(key); setSortDir("desc"); }
  };

  const getBadge = (promedio: number, entregas: number, total: number) => {
    const pctEntrega = total > 0 ? entregas / total : 0;
    if (promedio >= 90 && pctEntrega >= 0.9) return { label: "Estrella", emoji: "⭐", color: "bg-amber/10 text-amber border-amber/20" };
    if (promedio >= 70 && pctEntrega >= 0.7) return { label: "Consistente", emoji: "📈", color: "bg-atlantis-blue/10 text-atlantis-blue border-atlantis-blue/20" };
    if (pctEntrega < 0.5) return { label: "En Riesgo", emoji: "🚨", color: "bg-red-500/10 text-red-500 border-red-500/20" };
    return { label: "Regular", emoji: "📊", color: "bg-atlantis-light text-atlantis-deep/50 border-atlantis-border" };
  };

  const SortBtn = ({ k, label }: { k: SortKey; label: string }) => (
    <button
      onClick={() => handleSort(k)}
      className={`text-[9px] font-black uppercase tracking-widest transition-colors ${
        sortBy === k ? "text-atlantis-blue" : "text-atlantis-deep/30 hover:text-atlantis-deep/60"
      }`}
    >
      {label} {sortBy === k ? (sortDir === "desc" ? "↓" : "↑") : ""}
    </button>
  );

  return (
    <div className="bg-white rounded-[2.5rem] border border-atlantis-border shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-10 py-6 border-b border-atlantis-border/50 flex items-center justify-between">
        <h3 className="font-black text-atlantis-deep">Ranking de Alumnos</h3>
        <span className="text-[9px] font-black uppercase tracking-widest text-atlantis-deep/30">{clase.alumnos.length} inscritos</span>
      </div>

      {/* Sort Controls */}
      <div className="px-10 py-4 border-b border-atlantis-border/30 flex items-center gap-6 bg-atlantis-light/30">
        <span className="text-[9px] font-black uppercase tracking-widest text-atlantis-deep/20">Ordenar:</span>
        <SortBtn k="nombre" label="Nombre" />
        <SortBtn k="promedio" label="Promedio" />
        <SortBtn k="entregas" label="Entregas" />
        <SortBtn k="ia" label="IA Score" />
      </div>

      {/* Table */}
      <div className="divide-y divide-atlantis-border/30">
        {sorted.map((alumno, i) => {
          const badge = getBadge(alumno.promedio, alumno.entregadas, alumno.totalTareas);
          return (
            <div key={alumno.id} className="px-10 py-5 flex items-center gap-6 hover:bg-atlantis-light/30 transition-colors">
              {/* Rank */}
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                i === 0 ? "bg-amber/10 text-amber" :
                i === 1 ? "bg-atlantis-light text-atlantis-deep/50" :
                i === 2 ? "bg-amber/5 text-amber/60" :
                "bg-atlantis-light/50 text-atlantis-deep/20"
              }`}>
                {i + 1}
              </div>

              {/* Avatar + Name */}
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <span className="text-2xl">{alumno.avatar}</span>
                <div className="min-w-0">
                  <p className="font-black text-atlantis-deep text-sm truncate">{alumno.nombre}</p>
                  <p className="text-[10px] text-atlantis-deep/30 font-medium truncate">{alumno.email}</p>
                </div>
              </div>

              {/* Badge */}
              <div className={`px-3 py-1 rounded-full border text-[8px] font-black uppercase tracking-widest shrink-0 ${badge.color}`}>
                {badge.emoji} {badge.label}
              </div>

              {/* Stats */}
              <div className="flex gap-6 shrink-0">
                <div className="text-center">
                  <div className={`text-sm font-black ${alumno.promedio >= 80 ? "text-emerald" : alumno.promedio >= 60 ? "text-amber" : "text-red-500"}`}>
                    {alumno.promedio}
                  </div>
                  <div className="text-[7px] font-black uppercase tracking-widest text-atlantis-deep/20">Prom</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-black text-atlantis-deep">{alumno.entregadas}/{alumno.totalTareas}</div>
                  <div className="text-[7px] font-black uppercase tracking-widest text-atlantis-deep/20">Entregas</div>
                </div>
                <div className="text-center">
                  <div className={`text-sm font-black ${alumno.iaPromedio > 50 ? "text-red-500" : alumno.iaPromedio > 30 ? "text-amber" : "text-emerald"}`}>
                    {alumno.iaPromedio}%
                  </div>
                  <div className="text-[7px] font-black uppercase tracking-widest text-atlantis-deep/20">IA</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
