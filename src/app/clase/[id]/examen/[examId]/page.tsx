"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getClase, Clase } from "@/lib/sol-store";
import AntiCheatGuard from "@/components/sol/AntiCheatGuard";

// Preguntas mock hardcoded para la demo
const PREGUNTAS_MOCK = [
  { id: "q1", pregunta: "¿Qué es la partida doble en contabilidad?", opciones: ["Un método de registro contable", "Un tipo de impuesto", "Un documento fiscal", "Una forma de auditoría"], correcta: 0 },
  { id: "q2", pregunta: "¿Cuál de las siguientes es una cuenta de activo?", opciones: ["Proveedores", "Capital social", "Bancos", "Ventas"], correcta: 2 },
  { id: "q3", pregunta: "¿Qué es el debe en contabilidad?", opciones: ["Lo que se adeuda al gobierno", "El lado izquierdo de una cuenta", "El saldo final", "Un tipo de nota de crédito"], correcta: 1 },
  { id: "q4", pregunta: "¿Qué representa el capital contable?", opciones: ["Dinero en efectivo", "Deudas totales", "Inversión de los propietarios", "Gastos operativos"], correcta: 2 },
  { id: "q5", pregunta: "¿Cuál es la ecuación contable fundamental?", opciones: ["Activo = Pasivo + Capital", "Ingreso = Gasto + Utilidad", "Debe = Haber - Saldo", "Ventas = Costos + Margen"], correcta: 0 },
  { id: "q6", pregunta: "¿Qué son los gastos de operación?", opciones: ["Inversiones a largo plazo", "Costos necesarios para funcionar", "Impuestos pagados", "Dividendos distribuidos"], correcta: 1 },
  { id: "q7", pregunta: "¿Qué es un balance general?", opciones: ["Un resumen de ventas", "Un estado financiero de posición", "Un recibo de pago", "Un contrato mercantil"], correcta: 1 },
  { id: "q8", pregunta: "¿Qué tipo de cuenta es 'Proveedores'?", opciones: ["Activo", "Pasivo", "Capital", "Resultado"], correcta: 1 },
];

export default function ExamenPage() {
  const { id, examId } = useParams<{ id: string; examId: string }>();
  const [clase, setClase] = useState<Clase | null>(null);
  const [preguntaActual, setPreguntaActual] = useState(0);
  const [respuestas, setRespuestas] = useState<Record<string, number>>({});
  const [terminado, setTerminado] = useState(false);
  const [tiempoRestante, setTiempoRestante] = useState(600); // 10 minutos
  const [violaciones, setViolaciones] = useState(0);

  useEffect(() => {
    if (id) setClase(getClase(id as string));
  }, [id]);

  // Timer
  useEffect(() => {
    if (terminado) return;
    const interval = setInterval(() => {
      setTiempoRestante((prev) => {
        if (prev <= 1) {
          setTerminado(true);
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [terminado]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  const handleResponder = (opcionIdx: number) => {
    const qId = PREGUNTAS_MOCK[preguntaActual].id;
    setRespuestas((prev) => ({ ...prev, [qId]: opcionIdx }));
  };

  const handleSiguiente = () => {
    if (preguntaActual < PREGUNTAS_MOCK.length - 1) {
      setPreguntaActual((prev) => prev + 1);
    } else {
      setTerminado(true);
    }
  };

  const calcularResultado = () => {
    let correctas = 0;
    PREGUNTAS_MOCK.forEach((q) => {
      if (respuestas[q.id] === q.correcta) correctas++;
    });
    return { correctas, total: PREGUNTAS_MOCK.length, pct: Math.round((correctas / PREGUNTAS_MOCK.length) * 100) };
  };

  if (!clase) {
    return (
      <div className="min-h-screen bg-[#fcfdfe] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-amber border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (terminado) {
    const resultado = calcularResultado();
    return (
      <div className="min-h-screen bg-[#fcfdfe] flex items-center justify-center p-8">
        <div className="bg-white rounded-[3rem] p-20 text-center border border-atlantis-border shadow-3xl max-w-lg w-full">
          <div className={`text-7xl mb-8 ${resultado.pct >= 70 ? "" : "grayscale"}`}>
            {resultado.pct >= 90 ? "🏆" : resultado.pct >= 70 ? "✅" : resultado.pct >= 50 ? "📝" : "📕"}
          </div>
          <h2 className="text-4xl font-serif font-black text-atlantis-deep mb-4 italic">Examen Finalizado</h2>
          <div className={`text-6xl font-black mb-4 ${resultado.pct >= 70 ? "text-emerald" : resultado.pct >= 50 ? "text-amber" : "text-red-500"}`}>
            {resultado.pct}%
          </div>
          <p className="text-atlantis-deep/50 font-medium text-lg mb-2">
            {resultado.correctas} de {resultado.total} respuestas correctas
          </p>
          {violaciones > 0 && (
            <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-4 mt-6 mb-8">
              <p className="text-red-500 font-black text-xs uppercase tracking-widest">⚠️ {violaciones} violaciones de integridad registradas</p>
            </div>
          )}
          <div className="flex gap-4 justify-center mt-10">
            <Link
              href={`/sol/clase/${clase.id}`}
              className="bg-atlantis-deep text-white font-black px-8 py-4 rounded-2xl shadow-xl text-xs uppercase tracking-widest hover:bg-atlantis-blue transition-all active:scale-95"
            >
              Volver a Clase
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const pregunta = PREGUNTAS_MOCK[preguntaActual];
  const seleccion = respuestas[pregunta.id];

  return (
    <AntiCheatGuard onViolation={(n) => setViolaciones(n)} maxIntentos={2}>
      <div className="min-h-screen bg-[#fcfdfe] text-atlantis-deep">
        {/* Exam Header */}
        <header className="bg-atlantis-deep text-white sticky top-0 z-[100] shadow-2xl">
          <div className="max-w-4xl mx-auto px-8 py-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-red-500/20 rounded-xl flex items-center justify-center text-xl">📝</div>
              <div>
                <h1 className="text-base font-black tracking-tight">Examen en Curso</h1>
                <p className="text-[9px] font-black tracking-[0.2em] text-red-400 uppercase">{clase.nombre} · Monitoreado</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <p className={`text-2xl font-black font-mono ${tiempoRestante < 60 ? "text-red-400 animate-pulse" : "text-white"}`}>
                  {formatTime(tiempoRestante)}
                </p>
                <p className="text-[8px] font-black uppercase tracking-widest text-white/30">Restante</p>
              </div>
              <div className="bg-white/10 px-4 py-2 rounded-xl text-center">
                <p className="text-xs font-black">{preguntaActual + 1}/{PREGUNTAS_MOCK.length}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-8 py-16">
          {/* Progress dots */}
          <div className="flex gap-2 mb-12 justify-center">
            {PREGUNTAS_MOCK.map((q, i) => (
              <div
                key={q.id}
                className={`w-3 h-3 rounded-full transition-all ${
                  i === preguntaActual ? "bg-atlantis-blue scale-150 shadow-lg shadow-atlantis-blue/30" :
                  respuestas[q.id] !== undefined ? "bg-emerald" : "bg-atlantis-border"
                }`}
              />
            ))}
          </div>

          {/* Question Card */}
          <div className="bg-white rounded-[3rem] border-2 border-atlantis-blue p-12 md:p-16 shadow-3xl mb-10">
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-atlantis-blue mb-6">Pregunta {preguntaActual + 1}</p>
            <h2 className="text-3xl font-serif font-black text-atlantis-deep italic leading-relaxed mb-12">
              {pregunta.pregunta}
            </h2>

            <div className="grid grid-cols-1 gap-4">
              {pregunta.opciones.map((opcion, idx) => (
                <button
                  key={idx}
                  onClick={() => handleResponder(idx)}
                  className={`w-full text-left px-8 py-6 rounded-2xl border-2 transition-all font-bold ${
                    seleccion === idx
                      ? "border-atlantis-blue bg-atlantis-blue text-white shadow-xl shadow-atlantis-blue/20"
                      : "border-atlantis-border bg-white text-atlantis-deep hover:border-atlantis-blue/30 hover:bg-atlantis-light"
                  }`}
                >
                  <span className={`inline-block w-8 h-8 rounded-lg mr-4 text-center leading-8 text-xs font-black ${
                    seleccion === idx ? "bg-white/20 text-white" : "bg-atlantis-light text-atlantis-blue"
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {opcion}
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <button
              onClick={() => setPreguntaActual((p) => Math.max(0, p - 1))}
              disabled={preguntaActual === 0}
              className="bg-atlantis-light text-atlantis-blue font-black px-8 py-4 rounded-2xl text-xs uppercase tracking-widest disabled:opacity-20 hover:bg-atlantis-blue hover:text-white transition-all active:scale-95"
            >
              ← Anterior
            </button>
            <button
              onClick={handleSiguiente}
              disabled={seleccion === undefined}
              className="bg-atlantis-deep text-white font-black px-8 py-4 rounded-2xl shadow-xl text-xs uppercase tracking-widest disabled:opacity-20 hover:bg-atlantis-blue transition-all active:scale-95"
            >
              {preguntaActual === PREGUNTAS_MOCK.length - 1 ? "Finalizar Examen" : "Siguiente →"}
            </button>
          </div>
        </main>
      </div>
    </AntiCheatGuard>
  );
}
