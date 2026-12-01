'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function AdaptabilidadPage05() {
  const [barquitoFluyendo, setBarquitoFluyendo] = useState<boolean>(false);
  const [opcionMision, setOpcionMision] = useState<string | null>('B');

  const siEstaEnMisManos = [
    'La respuesta que elijo dar ante el cambio',
    'Ajustar mis pensamientos y plan de acción',
    'Regular mis emociones con pausas o respiración',
    'Buscar soluciones prácticas y pedir apoyo',
    'Aprender de la experiencia para fortalecerme',
  ];

  const noEstaEnMisManos = [
    'Los cambios repentinos del entorno o el clima',
    'La falta de certeza total sobre el futuro',
    'Las decisiones o reacciones de otras personas',
    'Los imprevistos o modificaciones de horario',
    'Controlar cada variable de lo que ocurre',
  ];

  return (
    <div className="bg-[#f7f4ea] min-h-screen p-4 sm:p-6 flex flex-col justify-between items-center text-slate-800 font-sans select-none">

      <main className="w-full max-w-7xl bg-white rounded-[32px] p-6 sm:p-8 shadow-sm border border-slate-100 flex flex-col justify-between relative my-auto">
        <div className="flex items-center justify-between mb-6">
          <Link href={'/Adaptabilidad/page04'}>
            <button
              type="button"
              className="w-9 h-9 bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] rounded-full flex items-center justify-center font-bold text-sm transition cursor-pointer"
            >
              ←
            </button>
          </Link>

          <div className="flex items-center gap-3 bg-[#f1eff8] px-4 py-1.5 rounded-full">
            <span className="font-extrabold text-xs text-slate-700">
              05 <span className="font-normal text-slate-400">/ 06</span>
            </span>
            <div className="w-24 h-2 bg-white rounded-full overflow-hidden p-0.5 shadow-inner">
              <div className="w-5/6 h-full bg-[#bd1e51] rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight mb-1">
            12. Adaptabilidad frente a la incertidumbre —{' '}
            <span className="text-[#4f46e5]">4. Control y Resiliencia</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-3xl leading-relaxed">
            Reconocer lo que podemos organizar frente a lo que no depende de nosotros fortalece la percepción de control y conecta la adaptabilidad con la resiliencia y el aprendizaje experiencial.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-6">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="bg-[#fbfbfe] rounded-3xl p-5 border border-[#e8e6f5] shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-sky-600">🌱</span>
                    <h3 className="font-black text-sm text-slate-800">Adaptabilidad y Resiliencia</h3>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400">
                    Toca para activar el avance
                  </span>
                </div>

                <div className="w-full h-48 rounded-2xl bg-gradient-to-br from-emerald-100 via-sky-100 to-teal-200 border border-sky-200/80 mb-4 relative overflow-hidden flex flex-col items-center justify-center p-4 shadow-inner">
                  <div className="w-full flex justify-end mb-1">
                    <span className="bg-white/90 text-slate-700 text-[9px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs border border-slate-200/60">
                      🌱 Mentalidad de crecimiento y aprendizaje experiencial
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-4xl my-2">
                    <span>🌿</span>
                    <span className={barquitoFluyendo ? 'translate-x-4 transition-transform duration-500' : ''}>
                      🧭
                    </span>
                    <span>🏔️</span>
                  </div>

                  <div className="w-full flex justify-start mt-1">
                    <span className="bg-[#6366f1] text-white text-[10px] font-extrabold px-3 py-1 rounded-full shadow-2xs">
                      ¡Avanzar y aprender!
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setBarquitoFluyendo(!barquitoFluyendo)}
                className="w-full bg-gradient-to-r from-[#6366f1] to-[#7c3aed] hover:from-[#4f46e5] hover:to-[#6d28d9] text-white font-extrabold text-xs py-3 rounded-2xl shadow-2xs transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>🌱</span>
                <span>
                  {barquitoFluyendo
                    ? '¡Mentalidad de Crecimiento Activada!'
                    : '¡Activar Aprendizaje Experiencial y Control!'}
                </span>
                <span>✦</span>
              </button>
            </div>

            <div className="bg-[#fbfbfe] rounded-3xl p-5 border border-[#e8e6f5] shadow-2xs">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-black">
                  ◎
                </span>
                <h3 className="font-black text-sm text-slate-800">Percepción de Control ante el Cambio</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-2xl p-3.5">
                  <h4 className="text-xs font-black text-emerald-800 flex items-center gap-1.5 mb-2.5">
                    <span className="w-4 h-4 rounded-full bg-emerald-500 text-white text-[9px] flex items-center justify-center">
                      ✓
                    </span>
                    Lo que SÍ puedo organizar y elegir
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {siEstaEnMisManos.map((item, idx) => (
                      <li key={idx} className="text-[11px] font-bold text-slate-700 flex items-start gap-1.5">
                        <span className="text-emerald-600 font-black">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-purple-50/60 border border-purple-200/80 rounded-2xl p-3.5">
                  <h4 className="text-xs font-black text-[#4f46e5] flex items-center gap-1.5 mb-2.5">
                    <span className="text-sm">🌬️</span>
                    <span>Lo que NO controlo y acepto</span>
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {noEstaEnMisManos.map((item, idx) => (
                      <li key={idx} className="text-[11px] font-bold text-slate-700 flex items-start gap-1.5">
                        <span className="text-purple-500 font-black">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#faf8f5] rounded-3xl p-5 border border-[#f0ece1] shadow-2xs flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center text-xs font-black">
                🚩
              </span>
              <div>
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                  MISIÓN DE DECISIÓN
                </span>
                <h3 className="font-black text-sm text-slate-800">
                  El Cambio Repentino de Plan
                </h3>
              </div>
            </div>

            <div className="bg-[#f4f1fc] border border-[#e3dbf7] rounded-2xl p-3.5 flex items-start gap-2.5">
              <span className="text-sm text-[#4f46e5] flex-shrink-0 mt-0.5">☁️</span>
              <p className="text-xs sm:text-sm font-bold text-slate-700 leading-relaxed">
                Una actividad prevista cambia de último momento por factores externos y no hay certeza de cómo saldrá. ¿Cómo respondes?
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <div
                onClick={() => setOpcionMision('A')}
                className={`p-3 rounded-2xl border transition cursor-pointer flex items-start gap-3 ${
                  opcionMision === 'A'
                    ? 'bg-rose-50/80 border-rose-300 ring-2 ring-rose-200'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                  A
                </span>
                <div>
                  <p className="text-xs font-extrabold text-slate-800">
                    Frustrarme por lo que no salió como esperaba y abandonar el intento
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium">
                    La rigidez frente al cambio eleva el estrés y frena el aprendizaje.
                  </p>
                </div>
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
                  <p className="text-xs font-black mb-1">
                    Opción B (¡Adaptabilidad y Resiliencia!)
                  </p>
                  <p className="text-xs font-semibold leading-snug text-white/95">
                    Aceptar lo que no depende de mí, regular mi emoción, reorganizar lo que sí puedo hacer y extraer un aprendizaje útil de la experiencia.
                  </p>
                </div>
              </div>

              <div
                onClick={() => setOpcionMision('C')}
                className={`p-3 rounded-2xl border transition cursor-pointer flex items-start gap-3 ${
                  opcionMision === 'C'
                    ? 'bg-amber-50/80 border-amber-300 ring-2 ring-amber-200'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                  C
                </span>
                <div>
                  <p className="text-xs font-extrabold text-slate-800">
                    Forzar el plan anterior ignorando las nuevas condiciones
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium">
                    Falta de flexibilidad conductual ante una situación cambiante.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-emerald-50/90 border border-emerald-200 rounded-2xl p-3 flex items-center gap-2.5">
              <span className="w-5 h-5 rounded-full bg-emerald-500 text-white text-[10px] font-black flex items-center justify-center flex-shrink-0">
                ✓
              </span>
              <p className="text-[11px] font-extrabold text-emerald-900 leading-snug">
                ¡Excelente respuesta! Adaptarse fortalece la resiliencia mediante mentalidad de crecimiento y aprendizaje experiencial.
              </p>
            </div>

            <div className="bg-gradient-to-r from-[#4f46e5] via-[#6366f1] to-[#7c3aed] text-white rounded-2xl p-4 shadow-md flex flex-col gap-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-amber-300 text-amber-950 flex items-center justify-center text-xs font-black flex-shrink-0 shadow-2xs">
                    🏅
                  </div>
                  <div>
                    <span className="text-[9px] font-black uppercase tracking-wider text-amber-200 block">
                      LOGRO DESTACADO
                    </span>
                    <h4 className="text-sm font-black tracking-wide">
                      ¡TEMA 12 COMPLETADO!
                    </h4>
                  </div>
                </div>
                <span className="bg-white/20 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full flex-shrink-0">
                  +25 Pts
                </span>
              </div>

              <p className="text-[11px] text-white/95 font-medium leading-relaxed">
                Has integrado las claves del tema: cambio e incertidumbre como fuente de estrés, tolerancia y percepción de control, estrategias de adaptación y relación con la resiliencia.
              </p>

              <div className="bg-white/15 border border-white/20 rounded-xl p-2.5 flex items-center gap-2.5">
                <span className="text-base flex-shrink-0">🏆</span>
                <div>
                  <p className="text-xs font-black text-white">
                    Medalla Guardián de la Adaptabilidad
                  </p>
                  <p className="text-[10px] text-white/85 font-medium">
                    Insignia desbloqueada por integrar control y resiliencia
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-slate-100">
          <Link href={'/Adaptabilidad/page04'}>
            <button
              type="button"
              className="bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full flex items-center gap-2 transition cursor-pointer"
            >
              ← Atrás
            </button>
          </Link>

          <Link href={'/Adaptabilidad/page06'}>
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