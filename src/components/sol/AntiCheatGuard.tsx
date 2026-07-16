"use client";

import { useState, useEffect, useCallback, ReactNode } from "react";

interface AntiCheatGuardProps {
  children: ReactNode;
  onViolation?: (intentos: number) => void;
  maxIntentos?: number;
}

export default function AntiCheatGuard({ children, onViolation, maxIntentos = 2 }: AntiCheatGuardProps) {
  const [intentos, setIntentos] = useState(0);
  const [bloqueado, setBloqueado] = useState(false);
  const [alertaVisible, setAlertaVisible] = useState(false);

  const handleVisibilityChange = useCallback(() => {
    if (document.hidden) {
      setIntentos((prev) => {
        const next = prev + 1;
        if (next >= maxIntentos) {
          setBloqueado(true);
        } else {
          setAlertaVisible(true);
          setTimeout(() => setAlertaVisible(false), 4000);
        }
        onViolation?.(next);
        return next;
      });
    }
  }, [maxIntentos, onViolation]);

  useEffect(() => {
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [handleVisibilityChange]);

  if (bloqueado) {
    return (
      <div className="fixed inset-0 bg-atlantis-deep z-[500] flex items-center justify-center p-8">
        <div className="bg-white rounded-[3rem] p-20 text-center max-w-lg w-full shadow-3xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-red-500" />
          <div className="text-7xl mb-8">🔒</div>
          <h2 className="text-3xl font-black text-atlantis-deep mb-4">Sesión Bloqueada</h2>
          <p className="text-atlantis-deep/50 text-lg mb-4 font-medium leading-relaxed">
            Has salido de la aplicación <strong className="text-red-500">{intentos} veces</strong>. 
            Tu examen ha sido suspendido por protocolo anti-trampas.
          </p>
          <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-6 mb-8">
            <p className="text-red-500 font-black text-xs uppercase tracking-widest mb-2">Acción Requerida</p>
            <p className="text-atlantis-deep/60 text-sm">
              Solo tu profesor puede reactivar tu sesión de examen. Contacta al maestro para continuar.
            </p>
          </div>
          <button
            onClick={() => {
              setBloqueado(false);
              setIntentos(0);
            }}
            className="bg-atlantis-deep text-white font-black px-10 py-4 rounded-2xl shadow-xl text-xs uppercase tracking-widest hover:bg-atlantis-blue transition-all active:scale-95"
          >
            🔓 Maestro: Reactivar Sesión
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Alerta de advertencia */}
      {alertaVisible && (
        <div className="fixed top-0 left-0 right-0 z-[400] animate-in slide-in-from-top-10">
          <div className="bg-amber border-b-4 border-amber/80 text-atlantis-deep px-8 py-5 flex items-center justify-center gap-4 shadow-2xl">
            <span className="text-2xl">⚠️</span>
            <div>
              <p className="font-black text-sm uppercase tracking-widest">Advertencia de Integridad</p>
              <p className="text-xs font-medium opacity-80">
                Se detectó que saliste de la pestaña. Intento {intentos} de {maxIntentos}. Al siguiente se bloqueará el examen.
              </p>
            </div>
            <div className="bg-atlantis-deep/20 px-4 py-2 rounded-full">
              <span className="font-black text-xs">{intentos}/{maxIntentos}</span>
            </div>
          </div>
        </div>
      )}

      {/* Indicador persistente de monitoreo */}
      <div className="fixed top-4 right-4 z-[300] bg-white border border-atlantis-border rounded-full px-4 py-2 shadow-lg flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
        <span className="text-[9px] font-black uppercase tracking-widest text-atlantis-deep/40">Monitoreado</span>
      </div>

      {children}
    </div>
  );
}
