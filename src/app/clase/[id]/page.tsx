"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getClase, Clase, Alumno, Tarea } from "@/lib/sol-store";

type Tab = "muro" | "tareas" | "alumnos" | "biblioteca";

export default function ClasePage() {
  const { id } = useParams<{ id: string }>();
  const [clase, setClase] = useState<Clase | null>(null);
  const [tab, setTab] = useState<Tab>("muro");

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

  const tabs: { key: Tab; label: string; icon: string }[] = [
    { key: "muro", label: "Muro", icon: "☰" },
    { key: "tareas", label: "Tareas", icon: "✦" },
    { key: "alumnos", label: "Alumnos", icon: "◆" },
    { key: "biblioteca", label: "Biblioteca", icon: "◇" },
  ];

  return (
    <div className="min-h-screen bg-nova-black text-white">
      {/* Header */}
      <header className="bg-nova-obsidian sticky top-0 z-[100] shadow-2xl border-b border-nova-gold/20">
        <div className="max-w-7xl mx-auto px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="w-10 h-10 bg-nova-gold/10 border border-nova-gold/30 rounded-xl flex items-center justify-center text-nova-gold text-lg shadow-lg hover:bg-nova-gold/20 transition-all">
              ✦
            </Link>
            <div>
              <h1 className="text-base font-black tracking-tight text-white">{clase.nombre}</h1>
              <p className="text-[9px] font-black tracking-[0.2em] text-nova-gold uppercase">{clase.materia} · {clase.codigo}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href={`/clase/${clase.id}/analitica`} className="bg-nova-gold/10 border border-nova-gold/20 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-nova-gold hover:bg-nova-gold/20 transition-all">
              ✦ Analítica
            </Link>
            <Link href="/" className="text-white/40 hover:text-nova-gold text-xs font-black transition-colors">← Volver</Link>
          </div>
        </div>
      </header>

      {/* Banner */}
      <div className="h-40 relative overflow-hidden" style={{ background: `linear-gradient(135deg, #0a0a12, ${clase.color}44, #0d0d1a)` }}>
        {/* Gold watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span className="text-[12rem] font-black text-nova-gold/[0.03] leading-none">✦</span>
        </div>
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-nova-black/80 via-transparent to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-8 pb-6 w-full flex items-end justify-between">
            <div>
              <h2 className="text-4xl font-black text-white drop-shadow-lg">{clase.nombre}</h2>
              <p className="text-white/50 text-sm font-medium mt-1">{clase.alumnos.length} alumnos · {clase.tareas.length} actividades</p>
            </div>
            <div className="glass-dark rounded-2xl px-6 py-3 text-center border border-nova-gold/20">
              <p className="text-[8px] font-black uppercase tracking-widest text-white/40">Código</p>
              <p className="text-xl font-black text-nova-gold tracking-widest">{clase.codigo}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-white/[0.06] bg-nova-obsidian sticky top-[56px] z-[90]">
        <div className="max-w-7xl mx-auto px-8 flex gap-1">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-6 py-4 text-xs font-black uppercase tracking-widest transition-all border-b-2 ${
                tab === t.key
                  ? "text-nova-gold border-nova-gold"
                  : "text-white/30 border-transparent hover:text-white/60"
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-8 py-12">
        {tab === "muro" && <MuroTab clase={clase} />}
        {tab === "tareas" && <TareasTab clase={clase} />}
        {tab === "alumnos" && <AlumnosTab clase={clase} />}
        {tab === "biblioteca" && <BibliotecaTab clase={clase} />}
      </main>
    </div>
  );
}

function MuroTab({ clase }: { clase: Clase }) {
  return (
    <div className="space-y-6 animate-fade-up">
      <div className="glass-dark rounded-[2rem] border border-nova-gold/10 p-8">
        <textarea
          placeholder="Publica un anuncio para tu clase..."
          className="nova-input w-full rounded-2xl p-6 text-white outline-none transition-all font-medium resize-none h-24 placeholder:text-white/20 bg-white/[0.03] border border-white/[0.06] focus:border-nova-gold/30"
        />
        <div className="flex justify-end mt-4">
          <button className="btn-gold font-black px-6 py-3 rounded-2xl text-xs uppercase tracking-widest active:scale-95">
            Publicar
          </button>
        </div>
      </div>

      {clase.actividad.slice(0, 15).map((log) => (
        <div key={log.id} className="glass-dark rounded-[2rem] border border-white/[0.06] p-6 flex items-center gap-6 hover:border-nova-gold/20 transition-all">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 ${
            log.tipo === "entrega" ? "bg-nova-success/10 text-nova-success" :
            log.tipo === "examen" ? "bg-nova-danger/10 text-nova-danger" :
            log.tipo === "lectura" ? "bg-nova-info/10 text-nova-info" :
            "bg-nova-gold/10 text-nova-gold"
          }`}>
            {log.tipo === "entrega" ? "✎" : log.tipo === "examen" ? "◆" : log.tipo === "lectura" ? "☰" : "✦"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white">{log.descripcion}</p>
            <p className="text-[10px] text-white/30 font-medium mt-1">{log.fecha} · {log.hora}</p>
          </div>
          <span className="text-[8px] font-black uppercase tracking-widest text-white/20 bg-white/[0.04] px-3 py-1 rounded-full shrink-0 border border-white/[0.06]">
            {log.tipo}
          </span>
        </div>
      ))}
    </div>
  );
}

function TareasTab({ clase }: { clase: Clase }) {
  return (
    <div className="space-y-6 animate-fade-up">
      {clase.tareas.map((tarea) => {
        const entregaron = tarea.entregas.length;
        const total = clase.alumnos.length;
        const pct = total > 0 ? Math.round((entregaron / total) * 100) : 0;
        const vencida = new Date(tarea.fechaLimite) < new Date();
        return (
          <div key={tarea.id} className="glass-dark rounded-[2.5rem] border border-white/[0.06] p-10 hover:border-nova-gold/20 transition-all">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${
                    tarea.tipo === "examen" ? "bg-nova-danger/10 text-nova-danger border-nova-danger/20" : "bg-nova-gold/10 text-nova-gold border-nova-gold/20"
                  }`}>
                    {tarea.tipo}
                  </span>
                  {vencida && <span className="text-[9px] font-black text-white/20">Vencida</span>}
                </div>
                <h4 className="text-xl font-black text-white">{tarea.titulo}</h4>
                <p className="text-white/40 text-sm font-medium mt-2 leading-relaxed">{tarea.descripcion}</p>
              </div>
              {tarea.tipo === "examen" && (
                <Link
                  href={`/clase/${clase.id}/examen/${tarea.id}`}
                  className="btn-gold px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shrink-0 ml-6"
                >
                  Abrir Examen
                </Link>
              )}
            </div>

            {/* Progress bar */}
            <div className="mb-4">
              <div className="flex justify-between mb-2">
                <span className="text-[9px] font-black text-white/30 uppercase tracking-widest">{entregaron} de {total} entregaron</span>
                <span className="text-[9px] font-black text-nova-gold">{pct}%</span>
              </div>
              <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-nova-gold to-nova-gold-light rounded-full transition-all" style={{ width: `${pct}%` }} />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[9px] font-black text-white/20 uppercase tracking-widest">Entregas:</span>
              <div className="flex -space-x-1">
                {tarea.entregas.slice(0, 8).map((e) => {
                  const alumno = clase.alumnos.find((a) => a.id === e.alumnoId);
                  return <span key={e.id} className="text-sm" title={alumno?.nombre}>{alumno?.avatar}</span>;
                })}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function AlumnosTab({ clase }: { clase: Clase }) {
  return (
    <div className="nova-card rounded-[2.5rem] border border-white/[0.06] overflow-hidden animate-fade-up">
      <div className="px-10 py-6 border-b border-white/[0.06]">
        <h3 className="font-black text-white text-lg">Alumnos Inscritos</h3>
        <p className="text-[10px] text-white/30 font-medium mt-1">{clase.alumnos.length} miembros activos</p>
      </div>
      <div className="divide-y divide-white/[0.04]">
        {clase.alumnos.map((alumno) => (
          <div key={alumno.id} className="glass-dark px-10 py-5 flex items-center gap-6 hover:bg-nova-gold/[0.03] transition-colors">
            <span className="text-3xl">{alumno.avatar}</span>
            <div className="flex-1 min-w-0">
              <p className="font-black text-white truncate">{alumno.nombre}</p>
              <p className="text-[10px] text-white/30 font-medium">{alumno.email}</p>
            </div>
            <span className="text-[9px] font-black text-nova-gold/60 uppercase tracking-widest">
              Desde {alumno.fechaIngreso}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BibliotecaTab({ clase }: { clase: Clase }) {
  return (
    <div className="animate-fade-up">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {clase.libros.map((libro) => (
          <div key={libro.id} className="nova-card rounded-[2.5rem] border border-white/[0.06] p-8 text-center hover:border-nova-gold/30 hover:shadow-[0_0_40px_rgba(212,175,55,0.06)] transition-all group">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-nova-gold/[0.06] border border-nova-gold/10 flex items-center justify-center text-3xl text-nova-gold group-hover:bg-nova-gold/10 transition-colors">
              ◆
            </div>
            <h4 className="text-lg font-black text-white mb-2">{libro.titulo}</h4>
            <p className="text-white/40 text-sm font-medium mb-4">{libro.autor}</p>
            <div className="flex items-center justify-center gap-4">
              <span className="text-[9px] font-black uppercase tracking-widest text-white/20 bg-white/[0.04] px-3 py-1 rounded-full border border-white/[0.06]">{libro.categoria}</span>
              <span className="text-[9px] font-black text-nova-gold">{libro.lectoPor} lectores</span>
            </div>
          </div>
        ))}

        {/* Upload placeholder */}
        <div className="border-2 border-dashed border-white/[0.08] rounded-[2.5rem] p-8 flex flex-col items-center justify-center min-h-[250px] hover:border-nova-gold/30 transition-colors cursor-pointer group">
          <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mb-4 group-hover:bg-nova-gold/10 group-hover:border-nova-gold/20 transition-all">
            <svg className="w-6 h-6 text-white/20 group-hover:text-nova-gold/60 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5-5m0 0l5 5m-5-5v12" />
            </svg>
          </div>
          <p className="text-white/20 font-black text-sm group-hover:text-nova-gold/60 transition-colors">Subir Material</p>
          <p className="text-[9px] text-white/10 font-medium mt-1">PDF, DOCX, PPT</p>
        </div>
      </div>
    </div>
  );
}
