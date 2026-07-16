"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getClases, crearClase, Clase } from "@/lib/sol-store";

const ESCUELAS_DISPONIBLES = [
  "Universidad Nacional Autónoma de México (UNAM)",
  "Instituto Politécnico Nacional (IPN)",
  "Tecnológico de Monterrey (ITESM)",
  "Universidad Autónoma Metropolitana (UAM)",
  "Universidad de Guadalajara (UdeG)",
  "Universidad Iberoamericana (UIA)",
  "Instituto Tecnológico Autónomo de México (ITAM)",
  "Universidad Anáhuac",
  "Escuela Libre de Derecho",
  "El Colegio de México (Colmex)",
];

const CARD_GRADIENTS = [
  "linear-gradient(135deg, #1a1a4e 0%, #2d1b69 40%, #1e3a5f 100%)",
  "linear-gradient(135deg, #0d3b4e 0%, #1a4e5e 40%, #0e4a3f 100%)",
  "linear-gradient(135deg, #3b1a4e 0%, #4e1a3b 40%, #2d1b69 100%)",
  "linear-gradient(135deg, #1a3b4e 0%, #1b4e69 40%, #0d3b4e 100%)",
];

export default function NovaclassDashboard() {
  const [clases, setClases] = useState<Clase[]>([]);
  const [showCrear, setShowCrear] = useState(false);
  const [nombre, setNombre] = useState("");
  const [materia, setMateria] = useState("");
  const [escuela, setEscuela] = useState("");

  useEffect(() => {
    setClases(getClases());
  }, []);

  const handleCrear = () => {
    if (!nombre.trim()) return;
    crearClase(nombre.trim(), materia.trim() || "General");
    setClases(getClases());
    setNombre("");
    setMateria("");
    setEscuela("");
    setShowCrear(false);
  };

  const totalAlumnos = clases.reduce((a, c) => a + c.alumnos.length, 0);
  const totalTareas = clases.reduce((a, c) => a + c.tareas.length, 0);
  const totalEntregas = clases.reduce(
    (a, c) => a + c.tareas.reduce((b, t) => b + t.entregas.length, 0),
    0
  );

  return (
    <div className="min-h-screen nova-bg text-white">
      {/* ───────── Header ───────── */}
      <header className="bg-nova-obsidian/90 backdrop-blur-xl sticky top-0 z-[100] border-b border-[rgba(212,175,55,0.18)]">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-nova-gold-light to-nova-gold flex items-center justify-center shadow-xl shadow-nova-gold/20 group-hover:shadow-nova-gold/40 transition-shadow">
              <span className="text-nova-black text-xl font-black">✦</span>
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight">
                <span className="gold-shimmer">NOVA</span>
                <span className="text-white">CLASS</span>
              </h1>
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-nova-gold/60">
                Sistema Organizacional de Logro
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/padron"
              className="btn-outline-gold"
            >
              Padrón A-Z
            </Link>
            <Link
              href="/unirse"
              className="btn-outline-gold"
            >
              Vista Alumno
            </Link>
          </div>
        </div>
      </header>

      {/* ───────── Main ───────── */}
      <main className="max-w-7xl mx-auto px-8 py-16">
        {/* Hero */}
        <div className="mb-16 animate-fade-up">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-nova-gold mb-4">
            Panel del Docente
          </p>
          <h2 className="text-5xl md:text-7xl font-serif font-black italic mb-6 text-white">
            Buenos días,{" "}
            <span className="text-gold-gradient">Profesor</span>
          </h2>
          <p className="text-xl text-white/40 font-medium max-w-2xl leading-relaxed">
            Gestiona tus clases, monitorea el progreso de tus alumnos y asigna
            tareas desde el centro de control de{" "}
            <span className="text-nova-gold font-bold">NOVACLASS</span>.
          </p>
        </div>

        {/* ───────── Stats ───────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            { label: "Clases Activas", value: clases.length, icon: "✦" },
            { label: "Alumnos Inscritos", value: totalAlumnos, icon: "◆" },
            { label: "Tareas Asignadas", value: totalTareas, icon: "☰" },
            { label: "Entregas Recibidas", value: totalEntregas, icon: "✓" },
          ].map((stat, idx) => (
            <div
              key={stat.label}
              className="nova-stat-card text-center animate-fade-up"
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              <div className="text-nova-gold text-2xl mb-3 opacity-60">
                {stat.icon}
              </div>
              <div className="text-4xl font-black text-gold-gradient mb-2">
                {stat.value}
              </div>
              <div className="text-[9px] font-black uppercase tracking-widest text-white/30">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* ───────── Section: Mis Clases ───────── */}
        <div className="flex items-center justify-between mb-10">
          <h3 className="text-2xl font-black text-white">Mis Clases</h3>
          <button
            onClick={() => setShowCrear(!showCrear)}
            className="btn-gold"
          >
            + Nueva Clase
          </button>
        </div>

        {/* ───────── Crear Clase Form ───────── */}
        {showCrear && (
          <div className="glass-dark rounded-[2.5rem] p-10 mb-10 relative overflow-hidden animate-fade-up">
            {/* Ambient glow */}
            <div className="absolute -top-16 -right-16 w-56 h-56 bg-nova-gold/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-nova-gold/5 rounded-full blur-[80px] pointer-events-none" />

            <div className="relative z-10">
              <h4 className="text-xl font-black mb-2 text-white">
                Crear Nueva Clase
              </h4>
              <p className="text-white/30 text-sm mb-8">
                Completa los campos para registrar una nueva clase en el sistema.
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Nombre */}
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-3 block">
                    Nombre de la Clase
                  </label>
                  <input
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej: Contabilidad Avanzada"
                    className="nova-input"
                  />
                </div>

                {/* Materia */}
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-3 block">
                    Materia
                  </label>
                  <input
                    type="text"
                    value={materia}
                    onChange={(e) => setMateria(e.target.value)}
                    placeholder="Ej: Economía"
                    className="nova-input"
                  />
                </div>

                {/* Escuela */}
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-3 block">
                    Nombre de la escuela
                  </label>
                  <select
                    value={escuela}
                    onChange={(e) => setEscuela(e.target.value)}
                    className="nova-select"
                  >
                    <option value="" disabled>
                      Selecciona una escuela
                    </option>
                    {ESCUELAS_DISPONIBLES.map((esc) => (
                      <option key={esc} value={esc}>
                        {esc}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Submit */}
                <div className="flex items-end">
                  <button
                    onClick={handleCrear}
                    className="btn-gold w-full py-4 text-sm"
                  >
                    Crear ✦
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ───────── Clases Grid ───────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {clases.map((clase, idx) => {
            const pendientes = clase.tareas.filter(
              (t) => new Date(t.fechaLimite) > new Date()
            ).length;
            const gradient = CARD_GRADIENTS[idx % CARD_GRADIENTS.length];

            return (
              <Link
                key={clase.id}
                href={`/clase/${clase.id}`}
                className="group nova-card animate-fade-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Color banner */}
                <div
                  className="h-32 relative overflow-hidden"
                  style={{ background: gradient }}
                >
                  {/* Subtle pattern overlay */}
                  <div className="absolute inset-0 opacity-10">
                    <div
                      className="w-full h-full"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at 30% 50%, rgba(212,175,55,0.3) 0%, transparent 50%), radial-gradient(circle at 70% 30%, rgba(240,208,96,0.2) 0%, transparent 40%)",
                      }}
                    />
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-7xl text-white/5 font-serif font-black select-none">
                      ✦
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-8">
                    <h4 className="text-2xl font-black text-white drop-shadow-lg">
                      {clase.nombre}
                    </h4>
                  </div>
                  <div className="absolute top-4 right-6 bg-black/30 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10">
                    <span className="text-[10px] font-black text-nova-gold uppercase tracking-widest">
                      {clase.codigo}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 bg-nova-carbon/80">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-[9px] font-black uppercase tracking-widest text-nova-gold/80 bg-nova-gold/10 px-4 py-1.5 rounded-full border border-nova-gold/20">
                      {clase.materia}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="text-xl font-black text-gold-gradient">
                        {clase.alumnos.length}
                      </div>
                      <div className="text-[8px] font-black uppercase tracking-widest text-white/30">
                        Alumnos
                      </div>
                    </div>
                    <div>
                      <div className="text-xl font-black text-gold-gradient">
                        {clase.tareas.length}
                      </div>
                      <div className="text-[8px] font-black uppercase tracking-widest text-white/30">
                        Tareas
                      </div>
                    </div>
                    <div>
                      <div className="text-xl font-black text-nova-gold">
                        {pendientes}
                      </div>
                      <div className="text-[8px] font-black uppercase tracking-widest text-white/30">
                        Pendientes
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-white/[0.06] flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {clase.alumnos.slice(0, 5).map((a) => (
                        <span
                          key={a.id}
                          className="w-8 h-8 rounded-full bg-nova-slate border border-nova-gold/20 flex items-center justify-center text-xs text-white/60"
                        >
                          {a.avatar}
                        </span>
                      ))}
                      {clase.alumnos.length > 5 && (
                        <span className="w-8 h-8 rounded-full bg-nova-slate border border-nova-gold/20 flex items-center justify-center text-[10px] font-black text-nova-gold/60 ml-1">
                          +{clase.alumnos.length - 5}
                        </span>
                      )}
                    </div>
                    <span className="text-nova-gold font-black text-lg group-hover:translate-x-2 transition-transform duration-300">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Empty state */}
        {clases.length === 0 && (
          <div className="text-center py-24 animate-fade-up">
            <div className="text-6xl text-nova-gold/20 mb-6">✦</div>
            <h3 className="text-2xl font-black text-white/60 mb-3">
              Sin clases aún
            </h3>
            <p className="text-white/30 text-sm max-w-md mx-auto mb-8">
              Crea tu primera clase para comenzar a gestionar alumnos, tareas y
              entregas dentro de NOVACLASS.
            </p>
            <button
              onClick={() => setShowCrear(true)}
              className="btn-gold"
            >
              + Crear primera clase
            </button>
          </div>
        )}
      </main>

      {/* ───────── Footer ───────── */}
      <footer className="border-t border-white/[0.06] py-10 mt-16">
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
          <p className="text-[10px] font-black uppercase tracking-widest text-white/20">
            <span className="text-nova-gold/40">NOVA</span>
            <span className="text-white/20">CLASS</span>
            {" "}— Sistema Organizacional de Logro
          </p>
          <p className="text-[10px] text-white/15">
            {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}
