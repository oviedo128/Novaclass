"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getClase, Clase } from "@/lib/sol-store";
import StudentRanking from "@/components/sol/StudentRanking";
import ActivityChart from "@/components/sol/ActivityChart";

export default function AnaliticaPage() {
  const { id } = useParams<{ id: string }>();
  const [clase, setClase] = useState<Clase | null>(null);

  useEffect(() => {
    if (id) setClase(getClase(id as string));
  }, [id]);

  if (!clase) {
    return (
      <div className="min-h-screen bg-nova-black flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-nova-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const totalEntregas = clase.tareas.reduce((a, t) => a + t.entregas.length, 0);
  const entregasTotales = clase.alumnos.length * clase.tareas.length;
  const pctGeneral = entregasTotales > 0 ? Math.round((totalEntregas / entregasTotales) * 100) : 0;
  const promedioGeneral = clase.tareas.flatMap((t) => t.entregas).filter((e) => e.calificacion).map((e) => e.calificacion!);
  const promedio = promedioGeneral.length > 0 ? Math.round(promedioGeneral.reduce((a, b) => a + b, 0) / promedioGeneral.length) : 0;
  const sospechasIA = clase.tareas.flatMap((t) => t.entregas).filter((e) => e.sospechaIA > 50).length;

  return (
    <div className="min-h-screen bg-nova-black text-white">
      {/* Header */}
      <header className="bg-nova-obsidian border-b border-nova-gold/20 sticky top-0 z-[100] shadow-2xl">
        <div className="max-w-7xl mx-auto px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shadow-lg bg-nova-gold/10 border border-nova-gold/30 text-nova-gold hover:bg-nova-gold/20 transition-colors"
            >
              ✦
            </Link>
            <div>
              <h1 className="text-base font-black tracking-tight">
                Analítica:{" "}
                <span className="text-white/80">{clase.nombre}</span>
              </h1>
              <p className="text-[9px] font-black tracking-[0.2em] uppercase">
                <span className="gold-shimmer">NOVA</span>
                <span className="text-white">CLASS</span>
                <span className="text-white/40 ml-2">◆ Dashboard de Rendimiento</span>
              </p>
            </div>
          </div>
          <Link
            href={`/clase/${clase.id}`}
            className="text-white/40 hover:text-nova-gold text-xs font-black transition-colors"
          >
            ← Volver a Clase
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-16 space-y-12">
        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 animate-fade-up">
          {/* Tasa de Entrega */}
          <div className="nova-stat-card text-center">
            <div className="text-4xl font-black text-gold-gradient mb-1">
              {pctGeneral}%
            </div>
            <div className="text-[9px] font-black uppercase tracking-widest text-white/40">
              Tasa de Entrega
            </div>
          </div>

          {/* Promedio General */}
          <div className="nova-stat-card text-center">
            <div
              className={`text-4xl font-black mb-1 ${
                promedio >= 80
                  ? "text-nova-success"
                  : promedio >= 60
                  ? "text-nova-gold-light"
                  : "text-nova-danger"
              }`}
            >
              {promedio}
            </div>
            <div className="text-[9px] font-black uppercase tracking-widest text-white/40">
              Promedio General
            </div>
          </div>

          {/* Entregas Totales */}
          <div className="nova-stat-card text-center">
            <div className="text-4xl font-black text-gold-gradient mb-1">
              {totalEntregas}
            </div>
            <div className="text-[9px] font-black uppercase tracking-widest text-white/40">
              Entregas Totales
            </div>
          </div>

          {/* Alertas IA */}
          <div className="nova-stat-card text-center">
            <div
              className={`text-4xl font-black mb-1 ${
                sospechasIA > 3 ? "text-nova-danger" : "text-nova-success"
              }`}
            >
              {sospechasIA}
            </div>
            <div className="text-[9px] font-black uppercase tracking-widest text-white/40">
              Alertas IA
            </div>
          </div>
        </div>

        {/* Charts y Ranking side by side */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 animate-fade-up">
          <ActivityChart clase={clase} />

          {/* Entregas por tarea */}
          <div className="glass-dark rounded-[2.5rem] border border-nova-gold/10 p-10 shadow-2xl">
            <h3 className="font-black text-white text-lg mb-8 flex items-center gap-2">
              <span className="text-nova-gold">◆</span> Entregas por Tarea
            </h3>
            <div className="space-y-6">
              {clase.tareas.map((tarea) => {
                const total = clase.alumnos.length;
                const entregaron = tarea.entregas.length;
                const pct = total > 0 ? Math.round((entregaron / total) * 100) : 0;
                return (
                  <div key={tarea.id}>
                    <div className="flex justify-between mb-2">
                      <span className="text-xs font-bold text-white/80 truncate pr-4">
                        {tarea.titulo}
                      </span>
                      <span className="text-xs font-black text-nova-gold shrink-0">
                        {pct}%
                      </span>
                    </div>
                    <div className="h-3 bg-white/5 rounded-full overflow-hidden border border-white/5">
                      <div
                        className="h-full rounded-full transition-all bg-gradient-to-r from-nova-gold to-nova-gold-light"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-[9px] text-white/30 font-medium">
                        {entregaron}/{total} alumnos
                      </span>
                      <span className="text-[9px] text-white/30 font-medium uppercase">
                        {tarea.tipo}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Student Ranking */}
        <StudentRanking clase={clase} />
      </main>
    </div>
  );
}
