"use client";

import { getHorasActividad, Clase } from "@/lib/sol-store";

export default function ActivityChart({ clase }: { clase: Clase }) {
  const horas = getHorasActividad(clase);
  const max = Math.max(...horas, 1);

  return (
    <div className="glass-dark rounded-[2.5rem] p-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="font-black text-white text-lg">Actividad por Hora</h3>
          <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mt-1">Distribución de entregas en 24h</p>
        </div>
        <div className="flex gap-4 text-[9px] font-black uppercase tracking-widest text-white/30">
          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-nova-gold" /> Entregas</span>
        </div>
      </div>

      {/* Chart */}
      <div className="flex items-end gap-1 h-48 border-b border-white/10 pb-4">
        {horas.map((count, hour) => {
          const heightPct = (count / max) * 100;
          const isActive = count > 0;
          const isPeak = count === max && max > 0;
          return (
            <div key={hour} className="flex-1 flex flex-col items-center gap-1 group relative">
              {/* Tooltip */}
              <div className="opacity-0 group-hover:opacity-100 absolute -top-10 bg-nova-obsidian text-white text-[9px] font-black px-2 py-1 rounded-lg whitespace-nowrap transition-opacity z-10 shadow-xl border border-white/10">
                {hour}:00 — {count} entregas
              </div>
              {/* Bar */}
              <div
                className={`w-full rounded-t-lg transition-all duration-500 ${
                  isPeak ? "bg-nova-gold-light shadow-lg shadow-nova-gold/20" :
                  isActive ? "bg-nova-gold" : "bg-white/5"
                } group-hover:opacity-80`}
                style={{ height: `${Math.max(heightPct, 4)}%` }}
              />
            </div>
          );
        })}
      </div>

      {/* Hour labels */}
      <div className="flex gap-1 mt-2">
        {horas.map((_, hour) => (
          <div key={hour} className="flex-1 text-center text-[7px] font-black text-white/20">
            {hour % 3 === 0 ? `${hour}h` : ""}
          </div>
        ))}
      </div>

      {/* Insights */}
      <div className="mt-8 grid grid-cols-3 gap-4">
        <div className="bg-white/5 rounded-2xl p-5 text-center border border-white/5">
          <div className="text-2xl font-black text-gold-gradient">
            {horas.indexOf(Math.max(...horas))}:00
          </div>
          <div className="text-[8px] font-black uppercase tracking-widest text-white/30 mt-1">Hora Pico</div>
        </div>
        <div className="bg-white/5 rounded-2xl p-5 text-center border border-white/5">
          <div className="text-2xl font-black text-gold-gradient">
            {horas.reduce((a, b) => a + b, 0)}
          </div>
          <div className="text-[8px] font-black uppercase tracking-widest text-white/30 mt-1">Total Entregas</div>
        </div>
        <div className="bg-white/5 rounded-2xl p-5 text-center border border-white/5">
          <div className="text-2xl font-black text-gold-gradient">
            {horas.filter((h) => h > 0).length}
          </div>
          <div className="text-[8px] font-black uppercase tracking-widest text-white/30 mt-1">Horas Activas</div>
        </div>
      </div>
    </div>
  );
}
