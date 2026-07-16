"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getClase, Clase } from "@/lib/sol-store";
import AIDetector from "@/components/sol/AIDetector";

export default function TareaPage() {
  const { id, tareaId } = useParams<{ id: string; tareaId: string }>();
  const [clase, setClase] = useState<Clase | null>(null);
  const [respuesta, setRespuesta] = useState("");
  const [entregado, setEntregado] = useState(false);
  const [mostrarIA, setMostrarIA] = useState(false);

  useEffect(() => {
    if (id) setClase(getClase(id as string));
  }, [id]);

  if (!clase) {
    return (
      <div className="min-h-screen bg-[#fcfdfe] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-amber border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const tarea = clase.tareas.find((t) => t.id === tareaId);

  if (!tarea) {
    return (
      <div className="min-h-screen bg-[#fcfdfe] flex items-center justify-center">
        <p className="text-atlantis-deep/40 font-black">Tarea no encontrada</p>
      </div>
    );
  }

  const handleEntregar = () => {
    if (!respuesta.trim()) return;
    setEntregado(true);
    // Simular delay antes de mostrar análisis
    setTimeout(() => setMostrarIA(true), 1500);
  };

  return (
    <div className="min-h-screen bg-[#fcfdfe] text-atlantis-deep">
      <header className="bg-atlantis-deep text-white sticky top-0 z-[100] shadow-2xl">
        <div className="max-w-4xl mx-auto px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/sol" className="w-10 h-10 bg-amber rounded-xl flex items-center justify-center text-xl shadow-lg">☀️</Link>
            <div>
              <h1 className="text-base font-black tracking-tight">{tarea.titulo}</h1>
              <p className="text-[9px] font-black tracking-[0.2em] text-atlantis-cyan uppercase">{clase.nombre}</p>
            </div>
          </div>
          <Link href={`/sol/clase/${clase.id}`} className="text-white/40 hover:text-white text-xs font-black transition-colors">← Volver</Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-8 py-16">
        {/* Instrucciones */}
        <div className="bg-white rounded-[2.5rem] border border-atlantis-border p-10 shadow-sm mb-10">
          <div className="flex items-center gap-3 mb-6">
            <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${
              tarea.tipo === "examen" ? "bg-red-500/10 text-red-500 border-red-500/20" : "bg-atlantis-blue/10 text-atlantis-blue border-atlantis-blue/20"
            }`}>
              {tarea.tipo}
            </span>
            <span className="text-[9px] font-black text-atlantis-deep/20">Fecha límite: {new Date(tarea.fechaLimite).toLocaleDateString("es-MX")}</span>
          </div>
          <h2 className="text-3xl font-serif font-black text-atlantis-deep italic mb-6">{tarea.titulo}</h2>
          <p className="text-atlantis-deep/60 font-medium leading-relaxed text-lg">{tarea.descripcion}</p>
        </div>

        {/* Área de respuesta */}
        {!entregado ? (
          <div className="bg-white rounded-[2.5rem] border border-atlantis-border p-10 shadow-sm">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-atlantis-blue mb-6 block">Tu Respuesta</label>
            <textarea
              value={respuesta}
              onChange={(e) => setRespuesta(e.target.value)}
              placeholder="Escribe tu respuesta aquí..."
              rows={12}
              className="w-full bg-atlantis-light/50 border border-atlantis-border rounded-2xl p-6 text-atlantis-deep outline-none focus:border-atlantis-blue/50 transition-all font-medium resize-none placeholder:text-atlantis-deep/20 leading-relaxed"
            />
            <div className="flex items-center justify-between mt-8">
              <p className="text-[10px] text-atlantis-deep/20 font-medium">
                {respuesta.length} caracteres · {respuesta.split(/\s+/).filter(Boolean).length} palabras
              </p>
              <button
                onClick={handleEntregar}
                disabled={!respuesta.trim()}
                className="bg-atlantis-deep text-white font-black px-10 py-4 rounded-2xl shadow-xl shadow-atlantis-deep/20 text-xs uppercase tracking-widest disabled:opacity-20 hover:bg-atlantis-blue transition-all active:scale-95"
              >
                ✓ Entregar Tarea
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-in slide-in-from-bottom-10">
            {/* Confirmación */}
            <div className="bg-emerald/5 border border-emerald/20 rounded-[2.5rem] p-10 text-center">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="text-2xl font-black text-atlantis-deep mb-2">Tarea Entregada</h3>
              <p className="text-atlantis-deep/40 font-medium">Tu respuesta ha sido registrada correctamente.</p>
            </div>

            {/* AI Analysis */}
            {mostrarIA && (
              <div className="animate-in slide-in-from-bottom-4">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-atlantis-blue mb-6">Análisis de Originalidad</p>
                <AIDetector contenido={respuesta} />
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
