"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getClases } from "@/lib/sol-store";

export default function UnirsePage() {
  const router = useRouter();
  const [codigo, setCodigo] = useState("");
  const [nombre, setNombre] = useState("");
  const [error, setError] = useState("");

  const handleUnirse = () => {
    if (!codigo.trim()) {
      setError("Ingresa un código de clase");
      return;
    }
    if (!nombre.trim()) {
      setError("Ingresa tu nombre");
      return;
    }

    const clases = getClases();
    const clase = clases.find(
      (c) => c.codigo.toLowerCase() === codigo.trim().toLowerCase()
    );

    if (!clase) {
      setError(`No se encontró ninguna clase con el código "${codigo}"`);
      return;
    }

    router.push(`/clase/${clase.id}`);
  };

  return (
    <div className="min-h-screen bg-nova-black flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-nova-gold/5 blur-[160px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-nova-gold/3 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-md flex flex-col items-center gap-8 animate-fade-up">
        {/* Logo */}
        <div className="flex flex-col items-center gap-3">
          <span className="text-4xl text-nova-gold animate-gold-pulse select-none">
            ✦
          </span>
          <h1 className="text-3xl font-bold tracking-tight font-[family-name:var(--font-playfair)]">
            <span className="gold-shimmer">NOVA</span>
            <span className="text-white">CLASS</span>
          </h1>
          <p className="text-white/40 text-sm tracking-wide uppercase">
            Portal del Estudiante
          </p>
        </div>

        {/* Form Card */}
        <div className="w-full glass-dark rounded-2xl p-8 flex flex-col gap-6"
          style={{ border: "1px solid rgba(212,175,55,0.18)" }}
        >
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-semibold text-white font-[family-name:var(--font-playfair)]">
              Unirse a una Clase
            </h2>
            <p className="text-white/40 text-sm">
              Ingresa tu nombre y el código que te proporcionó tu profesor.
            </p>
          </div>

          {/* Name Input */}
          <div className="flex flex-col gap-2">
            <label htmlFor="nombre" className="text-sm text-white/60 font-medium">
              Tu Nombre
            </label>
            <input
              id="nombre"
              type="text"
              placeholder="Ej: María García"
              value={nombre}
              onChange={(e) => {
                setNombre(e.target.value);
                setError("");
              }}
              onKeyDown={(e) => e.key === "Enter" && handleUnirse()}
              className="nova-input w-full"
            />
          </div>

          {/* Code Input */}
          <div className="flex flex-col gap-2">
            <label htmlFor="codigo" className="text-sm text-white/60 font-medium">
              Código de Clase
            </label>
            <input
              id="codigo"
              type="text"
              placeholder="ABC123"
              value={codigo}
              onChange={(e) => {
                setCodigo(e.target.value.toUpperCase());
                setError("");
              }}
              onKeyDown={(e) => e.key === "Enter" && handleUnirse()}
              className="nova-input w-full text-center tracking-[0.3em] text-lg font-mono"
            />
          </div>

          {/* Error Display */}
          {error && (
            <div
              className="rounded-xl px-4 py-3 text-sm text-red-300 flex items-center gap-3"
              style={{
                background: "rgba(239,68,68,0.08)",
                border: "1px solid rgba(239,68,68,0.25)",
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-nova-danger shrink-0"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Submit Button */}
          <button
            onClick={handleUnirse}
            className="btn-gold w-full text-base py-3 rounded-xl font-semibold tracking-wide"
          >
            Unirse a la Clase →
          </button>
        </div>

        {/* Demo Hints */}
        <div className="w-full flex flex-col items-center gap-3">
          <p className="text-white/30 text-xs uppercase tracking-widest">
            Códigos de demostración
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {["MAT101", "HIS202", "BIO303"].map((code) => (
              <button
                key={code}
                onClick={() => {
                  setCodigo(code);
                  setError("");
                }}
                className="px-4 py-1.5 rounded-full text-xs font-mono tracking-widest transition-all duration-200 cursor-pointer hover:scale-105"
                style={{
                  background: "rgba(212,175,55,0.08)",
                  border: "1px solid rgba(212,175,55,0.18)",
                  color: "#D4AF37",
                }}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Link */}
        <div className="flex items-center gap-2 text-sm">
          <span className="text-white/30">¿Eres profesor?</span>
          <Link
            href="/"
            className="text-nova-gold hover:text-nova-gold-light transition-colors duration-200 font-medium"
          >
            Ir al Panel de Profesor →
          </Link>
        </div>
      </div>
    </div>
  );
}
