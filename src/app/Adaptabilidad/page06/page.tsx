'use client';

import React from 'react';
import Link from 'next/link';

export default function AdaptabilidadPage06() {
  const superpoderes = [
    {
      id: '01',
      titulo: 'Cambio e Incertidumbre',
      descripcion:
        'Reconozco cuándo lo inesperado genera estrés y ajusto mi respuesta con calma.',
      icono: '🌦️',
      badgeEstilo: 'bg-cyan-100 text-cyan-800',
      bordeTarjeta: 'border-cyan-200/80',
      iconoFondo: 'bg-emerald-100 text-emerald-700',
    },
    {
      id: '02',
      titulo: 'Estrategias de Adaptación',
      descripcion:
        'Aplico reestructuración cognitiva, flexibilidad conductual, regulación emocional y soluciones.',
      icono: '💡',
      badgeEstilo: 'bg-amber-100 text-amber-800',
      bordeTarjeta: 'border-amber-200/80',
      iconoFondo: 'bg-amber-100 text-amber-800',
    },
    {
      id: '03',
      titulo: 'Tolerancia y Control',
      descripcion:
        'Afronto lo ambiguo con mayor tolerancia y organizo acciones en lo que sí depende de mí.',
      icono: '🧭',
      badgeEstilo: 'bg-purple-100 text-purple-800',
      bordeTarjeta: 'border-purple-200/80',
      iconoFondo: 'bg-purple-100 text-purple-700',
    },
    {
      id: '04',
      titulo: 'Control y Resiliencia',
      descripcion:
        'Fortalezco mi resiliencia mediante mentalidad de crecimiento y aprendizaje experiencial.',
      icono: '🌱',
      badgeEstilo: 'bg-indigo-100 text-indigo-800',
      bordeTarjeta: 'border-indigo-200/80',
      iconoFondo: 'bg-teal-100 text-teal-700',
    },
  ];

  return (
    <div className="bg-[#f7f4ea] min-h-screen p-4 sm:p-6 flex flex-col justify-between items-center text-slate-800 font-sans select-none">

      <main className="w-full max-w-7xl bg-white rounded-[32px] p-6 sm:p-8 shadow-sm border border-slate-100 flex flex-col justify-between relative my-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6 bg-[#faf8f5] p-3 rounded-2xl border border-slate-100">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-slate-700">
            <span className="text-amber-500 text-base">🏆</span>
            Paso 06 de 06: Celebración Final
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-center">
            <span className="text-[11px] font-extrabold text-slate-500 whitespace-nowrap">
              🎯 100% Completado <span className="text-slate-400 font-normal">| 06 / 06</span>
            </span>
            <div className="w-32 h-2.5 bg-slate-200 rounded-full overflow-hidden p-0.5">
              <div className="w-full h-full bg-gradient-to-r from-amber-400 to-[#f39a1e] rounded-full"></div>
            </div>
          </div>

          <span className="bg-[#15803d] text-white font-extrabold text-xs px-3.5 py-1 rounded-full shadow-2xs flex items-center gap-1">
            ✓ ¡TEMA COMPLETADO!
          </span>
        </div>

        <div className="w-full flex justify-start mb-2">
          <Link href={'/Adaptabilidad/page05'}>
            <button
              type="button"
              className="w-8 h-8 rounded-full hover:bg-amber-50 text-amber-500 flex items-center justify-center font-black text-lg transition cursor-pointer"
            >
              ‹
            </button>
          </Link>
        </div>

        <div className="flex flex-col items-center text-center my-1 relative">
          <div className="text-xs font-extrabold text-amber-800 bg-amber-100/90 px-4 py-1.5 rounded-full mb-5 shadow-2xs">
            🧠 ¡Cerebrito celebra tu adaptabilidad frente a la incertidumbre!
          </div>

          <div className="relative flex flex-col items-center mb-4">
            <div className="flex gap-1 -mb-2 z-0">
              <div className="w-3.5 h-6 bg-[#dc2626] rounded-t-sm"></div>
              <div className="w-3.5 h-6 bg-[#f59e0b] rounded-t-sm"></div>
            </div>

            <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-full bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 p-2 shadow-lg z-10 flex items-center justify-center border-2 border-dashed border-amber-200">
              <div className="w-full h-full rounded-full bg-amber-50 border-4 border-amber-300 flex flex-col items-center justify-center p-2 relative">
                <div className="w-14 h-14 rounded-full bg-emerald-100 border-2 border-amber-400 flex items-center justify-center text-2xl shadow-2xs">
                  🌱
                </div>
                <div className="mt-2 bg-white px-2.5 py-0.5 rounded-full border border-amber-200 flex items-center gap-1 shadow-2xs">
                  <span className="text-[8px] text-amber-500">●</span>
                  <span className="text-[8px] text-emerald-500">●</span>
                  <span className="text-[8px] text-blue-500">●</span>
                  <span className="text-[8px] text-purple-500">●</span>
                  <span className="text-[9px]">🛡️</span>
                </div>
              </div>
            </div>

            <span className="bg-[#dc2626] text-white text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-wider mt-3 shadow-2xs">
              ★ TEMA 12 • OFICIAL ★
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 font-extrabold text-xs px-4 py-1.5 rounded-full mb-4 shadow-2xs">
            <span>✓</span> GUARDIÁN DE LA ADAPTABILIDAD
          </div>

          <span className="text-amber-400 text-lg mb-1">👑</span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-800 tracking-tight mb-2">
            ¡Felicitaciones, gran explorador!
          </h1>
          <span className="text-amber-400 text-base mb-2">👑</span>

          <h2 className="text-base sm:text-lg font-extrabold text-[#6d28d9] mb-3">
            Has desbloqueado la Medalla: &quot;Guardián de la Adaptabilidad&quot;
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-2xl leading-relaxed mb-8">
            Recorriste las 4 estaciones del tema: cambio e incertidumbre, estrategias de adaptación, tolerancia y percepción de control, y control y resiliencia. Ahora sabes responder a lo inesperado regulando tus emociones, ajustando ideas y conductas, organizando lo que depende de ti y aprendiendo de cada experiencia.
          </p>

          <div className="w-full mb-8 text-left">
            <div className="flex items-center justify-between mb-3 px-1">
              <h3 className="text-xs sm:text-sm font-black text-slate-800 flex items-center gap-1.5">
                <span>🏆</span> Repaso de las 4 Secciones del Tema
              </h3>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-3 py-0.5 rounded-full">
                4 de 4 Completadas
              </span>
            </div>

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {superpoderes.map((poder) => (
                <div
                  key={poder.id}
                  className={`bg-[#faf8f5] rounded-3xl p-5 border ${poder.bordeTarjeta} shadow-2xs flex flex-col justify-between relative`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`w-8 h-8 rounded-xl ${poder.iconoFondo} flex items-center justify-center text-sm shadow-2xs`}
                      >
                        {poder.icono}
                      </div>
                      <span
                        className={`text-[10px] font-black px-2.5 py-0.5 rounded-full ${poder.badgeEstilo}`}
                      >
                        PASO {poder.id}
                      </span>
                    </div>

                    <h4 className="font-black text-sm text-slate-800 mb-1">
                      {poder.titulo}
                    </h4>
                    <p className="text-[11px] text-slate-600 font-medium leading-relaxed mb-4">
                      {poder.descripcion}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full self-start">
                    <span>✔</span> Habilidad Conquistada
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link href={'/'}>
              <button
                type="button"
                className="bg-gradient-to-r from-amber-400 to-[#f39a1e] hover:from-amber-500 hover:to-[#e08b12] text-slate-900 font-extrabold text-sm px-8 py-3.5 rounded-full shadow-md transition flex items-center gap-2 cursor-pointer"
              >
                <span>🗺️</span> ¡Volver al Mapa de Temas!
              </button>
            </Link>

            <Link href={'/Adaptabilidad/page01'}>
              <button
                type="button"
                className="bg-[#ede4fc] hover:bg-[#e2d5fc] text-[#4f46e5] font-extrabold text-sm px-7 py-3.5 rounded-full shadow-2xs transition flex items-center gap-2 cursor-pointer"
              >
                <span>🔄</span> Repasar Tema 12
              </button>
            </Link>
          </div>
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