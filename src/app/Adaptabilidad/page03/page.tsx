'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function AdaptabilidadPage03() {
  const [formulaActiva, setFormulaActiva] = useState<number | null>(null);
  const [bombillaEncendida, setBombillaEncendida] = useState<boolean>(false);
  const [opcionMision, setOpcionMision] = useState<string | null>('B');

  const formulas = [
    {
      id: 1,
      titulo: 'ESTRATEGIA 1',
      situacion: 'Reestructuración cognitiva',
      planB: 'Cambiar pensamientos rígidos o negativos por ideas más realistas y constructivas.',
      icono: '💡',
      accionIcono: '✨',
    },
    {
      id: 2,
      titulo: 'ESTRATEGIA 2',
      situacion: 'Flexibilidad conductual',
      planB: 'Ajustar acciones, reorganizar tareas y probar alternativas cuando cambia el entorno.',
      icono: '🔄',
      accionIcono: '🧩',
    },
    {
      id: 3,
      titulo: 'ESTRATEGIA 3',
      situacion: 'Regulación emocional',
      planB: 'Reconocer y gestionar emociones mediante pausas breves o respiración consciente.',
      icono: '🌬️',
      accionIcono: '🌿',
    },
    {
      id: 4,
      titulo: 'ESTRATEGIA 4',
      situacion: 'Pensamiento orientado a soluciones',
      planB: 'Enfocarse en opciones viables y pasos concretos en lugar de quedarse en el problema.',
      icono: '🎯',
      accionIcono: '🧭',
    },
  ];

  return (
    <div className="bg-[#f7f4ea] min-h-screen p-4 sm:p-6 flex flex-col justify-between items-center text-slate-800 font-sans select-none">

      <main className="w-full max-w-7xl bg-white rounded-[32px] p-6 sm:p-8 shadow-sm border border-slate-100 flex flex-col justify-between relative my-auto">
        <div className="flex items-center justify-between mb-6">
          <Link href={'/Adaptabilidad/page02'}>
            <button
              type="button"
              className="w-9 h-9 bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] rounded-full flex items-center justify-center font-bold text-sm transition cursor-pointer"
            >
              ←
            </button>
          </Link>

          <div className="flex items-center gap-3 bg-[#f1eff8] px-4 py-1.5 rounded-full">
            <span className="font-extrabold text-xs text-slate-700">
              03 <span className="font-normal text-slate-400">/ 06</span>
            </span>
            <div className="w-24 h-2 bg-white rounded-full overflow-hidden p-0.5 shadow-inner">
              <div className="w-3/6 h-full bg-[#bd1e51] rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight mb-1">
            12. Adaptabilidad frente a la incertidumbre —{' '}
            <span className="text-[#4f46e5]">2. Estrategias de Adaptación</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-3xl leading-relaxed">
            Frente a lo inesperado, combinar reestructuración cognitiva, flexibilidad conductual, regulación emocional y pensamiento orientado a soluciones ayuda a responder con eficacia.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-6">
          <div className="lg:col-span-6 bg-[#fbfbfe] rounded-3xl p-5 border border-[#e8e6f5] shadow-2xs flex flex-col justify-between">
            <div>
              <div className="w-full h-52 rounded-2xl bg-gradient-to-br from-amber-100 via-orange-50 to-indigo-100 border border-amber-200/70 mb-4 relative overflow-hidden flex flex-col items-center justify-center p-4 shadow-inner">
                <div className="flex items-center gap-3 text-5xl mb-2">
                  <span>💡</span>
                  <span>🔄</span>
                  <span>🌬️</span>
                  <span>🎯</span>
                </div>
                <div className="bg-white/95 border border-slate-200/80 px-3.5 py-1.5 rounded-full shadow-2xs flex items-center gap-1.5">
                  <span className="text-xs text-amber-600">🧭</span>
                  <span className="text-[11px] font-extrabold text-slate-700">
                    Ajustar ideas, conductas y emociones ante lo inesperado
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-amber-500">△</span>
                  <h3 className="font-black text-sm text-slate-800">
                    Las 4 Estrategias Clave de Adaptación
                  </h3>
                </div>
                <span className="bg-[#ede4fc] text-[#6b21a8] text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                  4 Estrategias
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                {formulas.map((formula) => {
                  const activa = formulaActiva === formula.id;
                  return (
                    <div
                      key={formula.id}
                      onClick={() => setFormulaActiva(formula.id)}
                      className={`p-3.5 rounded-2xl border transition cursor-pointer flex flex-col justify-between ${
                        activa
                          ? 'bg-amber-50/80 border-amber-400 ring-2 ring-amber-200'
                          : 'bg-white border-slate-200/80 hover:bg-slate-50'
                      }`}
                    >
                      <div>
                        <span className="text-[10px] font-black text-amber-700 uppercase tracking-wider flex items-center gap-1 mb-1">
                          <span>{formula.icono}</span> {formula.titulo}
                        </span>
                        <p className="text-xs font-extrabold text-slate-800 mb-2">
                          {formula.situacion}
                        </p>
                      </div>

                      <div className="bg-[#f4f1fc] border border-[#e3dbf7] rounded-xl p-2 flex items-start gap-1.5">
                        <span className="text-[11px] font-black text-[#4f46e5] flex-shrink-0">
                          {formula.accionIcono}
                        </span>
                        <p className="text-[11px] font-bold text-slate-700 leading-snug">
                          {formula.planB}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setBombillaEncendida(!bombillaEncendida)}
              className="w-full bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-slate-900 font-extrabold text-xs py-3 rounded-2xl shadow-2xs transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>💡</span>
              <span>
                {bombillaEncendida
                  ? '¡Estrategias de Adaptación Activadas!'
                  : '¡Activar Enfoque Orientado a Soluciones!'}
              </span>
            </button>
          </div>

          <div className="lg:col-span-6 bg-[#faf8f5] rounded-3xl p-5 border border-[#f0ece1] shadow-2xs flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center text-sm font-black">
                  🗂️
                </span>
                <div>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                    TOMA DE DECISIONES
                  </span>
                  <h3 className="font-black text-sm text-slate-800">
                    El Reto del Cambio de Plazo
                  </h3>
                </div>
              </div>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-1 rounded-full">
                +25 Pts
              </span>
            </div>

            <div className="bg-[#f4f1fc] border border-[#e3dbf7] rounded-2xl p-3.5 flex items-start gap-2.5">
              <span className="text-sm text-[#4f46e5] flex-shrink-0 mt-0.5">📌</span>
              <p className="text-xs sm:text-sm font-bold text-slate-700 leading-relaxed">
                Un proyecto o entrega se adelanta antes de lo previsto y sientes frustración inicial por el cambio. ¿Cómo aplicas las estrategias de adaptación?
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <div
                onClick={() => setOpcionMision('A')}
                className={`p-3 rounded-2xl border transition cursor-pointer flex items-center gap-3 ${
                  opcionMision === 'A'
                    ? 'bg-rose-50/80 border-rose-300 ring-2 ring-rose-200'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 text-xs font-black flex items-center justify-center flex-shrink-0">
                  A
                </span>
                <p className="text-xs font-bold text-slate-700">
                  Quedarme molesto pensando que no es posible cumplir y frenar el avance.
                </p>
              </div>

              <div
                onClick={() => setOpcionMision('B')}
                className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-start gap-3 ${
                  opcionMision === 'B'
                    ? 'bg-emerald-500 text-white border-emerald-600 ring-2 ring-emerald-300 shadow-2xs'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-white/25 text-white text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                  ✓
                </span>
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-xs font-black">¡Estrategia Adaptativa!</span>
                    <span className="text-xs">◎</span>
                  </div>
                  <p className="text-xs font-semibold leading-snug text-white/95 mb-1.5">
                    Reinterpretar el adelanto como una oportunidad para organizarme mejor, respirar para bajar la tensión, priorizar tareas y coordinar el plan.
                  </p>
                  <p className="text-[11px] font-extrabold text-emerald-100">
                    ¡Excelente elección! Combinas pensamiento realista, regulación emocional y flexibilidad conductual.
                  </p>
                </div>
              </div>

              <div
                onClick={() => setOpcionMision('C')}
                className={`p-3 rounded-2xl border transition cursor-pointer flex items-center gap-3 ${
                  opcionMision === 'C'
                    ? 'bg-amber-50/80 border-amber-300 ring-2 ring-amber-200'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 text-xs font-black flex items-center justify-center flex-shrink-0">
                  C
                </span>
                <p className="text-xs font-bold text-slate-700">
                  Actuar sin ordenar prioridades ni calmar la tensión del momento.
                </p>
              </div>
            </div>

            <div className="bg-[#fef3c7] border border-[#fde68a] rounded-2xl p-3 flex items-center gap-3 shadow-2xs">
              <div className="w-8 h-8 rounded-full bg-amber-400 text-amber-950 flex items-center justify-center text-sm flex-shrink-0 shadow-2xs">
                🏅
              </div>
              <div>
                <span className="text-[9px] font-black text-amber-800 uppercase tracking-wider block">
                  MEDALLA DESBLOQUEADA
                </span>
                <p className="text-xs font-black text-slate-800">Estratega del Cambio</p>
                <p className="text-[10px] font-bold text-amber-900">+25 Resili-Puntos Añadidos al Cofre</p>
              </div>
            </div>

            <div className="bg-[#f4f1fc] border border-[#e3dbf7] rounded-2xl p-3.5 flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-base flex-shrink-0">
                🦝
              </div>
              <div>
                <span className="text-[10px] font-black text-[#4f46e5] block mb-0.5">
                  Consejo de Tobi el Mapache:
                </span>
                <p className="text-xs font-bold text-slate-700 italic leading-snug">
                  &quot;Cambiar la interpretación, ajustar la conducta y regular las emociones facilita tomar mejores decisiones&quot;.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-slate-100">
          <Link href={'/Adaptabilidad/page02'}>
            <button
              type="button"
              className="bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full flex items-center gap-2 transition cursor-pointer"
            >
              ← Atrás
            </button>
          </Link>

          <Link href={'/Adaptabilidad/page04'}>
            <button
              type="button"
              className="bg-[#f39a1e] hover:bg-[#e08b12] text-white font-extrabold text-xs sm:text-sm px-8 py-2.5 rounded-full shadow-md transition flex items-center gap-2 cursor-pointer"
            >
              Continuar →
            </button>
          </Link>
        </div>
      </main>

      <footer className="w-full max-w-7xl mt-4 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 font-semibold px-2">
        <span>Plataforma Educativa de Aprendizaje Socioemocional • Nivel Inicial (5-7 años)</span>
        <span className="text-[#bd1e51] font-bold mt-1 sm:mt-0">
          ♡ Con amor para pequeños grandes exploradores
        </span>
      </footer>
    </div>
  );
}