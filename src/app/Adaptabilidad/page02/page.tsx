'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function AdaptabilidadPage02() {
  const [posturaActiva, setPosturaActiva] = useState<number>(2);
  const [posturaActivada, setPosturaActivada] = useState<boolean>(false);
  const [opcionMision, setOpcionMision] = useState<string | null>('B');

  const posturas = [
    {
      id: 1,
      titulo: '1. Respiración',
      subtitulo: 'De junco al sol',
      icono: '🌬️',
      tip: 'Inhala despacio como un tallo de bambú y suelta el aire suavemente con el viento.',
    },
    {
      id: 2,
      titulo: '2. Mecida suave',
      subtitulo: 'Balanceo calmo',
      icono: '〰️',
      tip: '¡Mueve tu tronco a la izquierda y derecha sin despegar los pies! ¡Baila como el bambú!',
    },
    {
      id: 3,
      titulo: '3. Anclaje',
      subtitulo: 'Pies firmes',
      icono: '⚓',
      tip: 'Siente tus pies bien plantados en el suelo mientras tu cuerpo se mece con calma.',
    },
  ];

  const posturaActual = posturas.find((p) => p.id === posturaActiva) || posturas[1];

  return (
    <div className="bg-[#f7f4ea] min-h-screen p-4 sm:p-6 flex flex-col justify-between items-center text-slate-800 font-sans select-none">

      <main className="w-full max-w-7xl bg-white rounded-[32px] p-6 sm:p-8 shadow-sm border border-slate-100 flex flex-col justify-between relative my-auto">
        <div className="flex items-center justify-between mb-6">
          <Link href={'/Adaptabilidad/page01'}>
            <button
              type="button"
              className="w-9 h-9 bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] rounded-full flex items-center justify-center font-bold text-sm transition cursor-pointer"
            >
              ←
            </button>
          </Link>

          <div className="flex items-center gap-3 bg-[#f1eff8] px-4 py-1.5 rounded-full">
            <span className="font-extrabold text-xs text-slate-700">
              02 <span className="font-normal text-slate-400">/ 06</span>
            </span>
            <div className="w-24 h-2 bg-white rounded-full overflow-hidden p-0.5 shadow-inner">
              <div className="w-2/6 h-full bg-[#bd1e51] rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight mb-1">
            11. Adaptabilidad frente a la incertidumbre —{' '}
            <span className="text-[#4f46e5]">1. El Bambú Flexible</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-3xl leading-relaxed">
            Aprende a respirar hondo y doblarte con suavidad cuando algo imprevisto cambia tus planes. ¡Los árboles flexibles bailan con la tormenta y nunca se quiebran!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-6">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="bg-[#fbfbfe] rounded-3xl p-5 border border-[#e8e6f5] shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm">
                      🎋
                    </span>
                    <div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                        GIMNASIO DEL VIENTO
                      </span>
                      <h3 className="font-black text-sm text-slate-800">
                        El Valle del Bambú Sabio
                      </h3>
                    </div>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center text-xs">
                    🍃
                  </span>
                </div>

                <div className="w-full h-44 rounded-2xl bg-gradient-to-br from-emerald-100 via-sky-50 to-amber-100 border border-emerald-200/70 mb-4 relative overflow-hidden flex flex-col items-center justify-center p-4 shadow-inner">
                  <div className="flex items-end gap-3 text-4xl mb-2">
                    <span className={posturaActivada ? 'rotate-6 transition-transform' : ''}>🎋</span>
                    <span className={posturaActivada ? '-rotate-6 transition-transform' : ''}>🎋</span>
                    <span>🌤️</span>
                    <span className={posturaActivada ? 'rotate-6 transition-transform' : ''}>🎋</span>
                  </div>
                  <div className="bg-white/95 border border-slate-200/80 px-3.5 py-1.5 rounded-full shadow-2xs flex items-center gap-1.5">
                    <span className="text-xs text-emerald-600">🍃</span>
                    <span className="text-[11px] font-extrabold text-slate-700">
                      El viento te invita a jugar
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-600">
                    Toca para probar una postura:
                  </span>
                  <span className="text-[10px] font-extrabold text-[#4f46e5]">
                    1 postura seleccionada
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5 mb-3">
                  {posturas.map((postura) => {
                    const activa = posturaActiva === postura.id;
                    return (
                      <button
                        key={postura.id}
                        type="button"
                        onClick={() => setPosturaActiva(postura.id)}
                        className={`p-3 rounded-2xl border transition cursor-pointer flex flex-col items-center text-center ${
                          activa
                            ? 'bg-emerald-500 text-white border-emerald-600 shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <span className="text-base mb-1">{postura.icono}</span>
                        <span className="text-[11px] font-black leading-tight">
                          {postura.titulo}
                        </span>
                        <span
                          className={`text-[10px] font-semibold mt-0.5 ${
                            activa ? 'text-emerald-50' : 'text-slate-400'
                          }`}
                        >
                          {postura.subtitulo}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-3 mb-3 flex items-center gap-2.5">
                  <span className="text-sm flex-shrink-0">🎋</span>
                  <p className="text-xs font-extrabold text-slate-700 leading-snug">
                    {posturaActual.tip}
                  </p>
                </div>

                <div className="bg-[#f4f1fc] border border-[#e3dbf7] rounded-2xl p-3 mb-4 flex items-start gap-2.5">
                  <span className="text-sm text-[#4f46e5] flex-shrink-0 mt-0.5">📍</span>
                  <p className="text-xs font-bold text-slate-700 leading-snug">
                    El secreto del bambú: El viento es solo aire jugando; si te meces con él, descubres nuevas vistas divertidas.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPosturaActivada(!posturaActivada)}
                className="w-full bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-slate-900 font-extrabold text-xs py-3 rounded-2xl shadow-2xs transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>🎋</span>
                <span>
                  {posturaActivada
                    ? '¡Postura de Bambú Flexible Activada!'
                    : '¡Activar Mi Postura de Bambú Flexible!'}
                </span>
                <span>✦</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#faf8f5] rounded-3xl p-5 border border-[#f0ece1] shadow-2xs flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center text-sm">
                  🛡️
                </span>
                <div>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                    DESAFÍO RÁPIDO
                  </span>
                  <h3 className="font-black text-sm text-slate-800">
                    El Reto del Viento Sorpresa
                  </h3>
                </div>
              </div>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-1 rounded-full">
                ✪ +25 Resili-Puntos
              </span>
            </div>

            <div className="bg-[#f4f1fc] border border-[#e3dbf7] rounded-2xl p-3.5 flex items-start gap-2.5">
              <span className="text-sm text-[#4f46e5] flex-shrink-0 mt-0.5">🌧️</span>
              <div>
                <span className="text-[10px] font-black text-[#4f46e5] block mb-0.5">
                  Situación sorpresa:
                </span>
                <p className="text-xs sm:text-sm font-bold text-slate-700 leading-relaxed">
                  Ibas a ir a los columpios del parque, pero de pronto empieza a llover muy fuerte y se cancela la salida. ¿Qué hace tu bambú flexible?
                </p>
              </div>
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
                <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-600 text-[10px] font-black flex items-center justify-center flex-shrink-0">
                  ✕
                </span>
                <div>
                  <span className="text-[10px] font-black text-slate-400 block">Opción A:</span>
                  <p className="text-xs font-bold text-slate-700">
                    Enojarse y patear el suelo gritando: ¡El día está arruinado!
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
                <span className="w-5 h-5 rounded-full bg-white/25 text-white text-[10px] font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                  ✓
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span className="text-xs font-black">Opción B (¡Actitud Bambú!):</span>
                    <span className="bg-emerald-700 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full">
                      ¡Correcto!
                    </span>
                  </div>
                  <p className="text-xs font-semibold leading-snug text-white/95">
                    Respirar profundo, sonreír y decir: ¡El agua regará las flores, mientras tanto podemos bailar bajo el techo o leer cuentos!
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
                <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-black flex items-center justify-center flex-shrink-0">
                  ☹
                </span>
                <div>
                  <span className="text-[10px] font-black text-slate-400 block">Opción C:</span>
                  <p className="text-xs font-bold text-slate-700">
                    Sentarse triste en un rincón y no querer jugar a nada más.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#fbfbfe] border border-[#e8e6f5] rounded-2xl p-3 flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-sm flex-shrink-0">
                  🏆
                </div>
                <div>
                  <span className="text-[9px] font-black text-[#4f46e5] uppercase tracking-wider block">
                    TROFEO OBTENIDO
                  </span>
                  <p className="text-xs font-black text-slate-800">Bambú Elástico</p>
                </div>
              </div>
              <span className="bg-amber-100 text-amber-900 text-[10px] font-black px-2.5 py-1 rounded-full">
                ✪ +25 Puntos
              </span>
            </div>

            <div className="bg-[#f4f1fc] border border-[#e3dbf7] rounded-2xl p-3.5 flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#4f46e5] text-white flex items-center justify-center text-sm flex-shrink-0 shadow-2xs">
                🧠
              </div>
              <div>
                <span className="text-[10px] font-black text-[#4f46e5] block mb-0.5">
                  Consejo de Cerebrito:
                </span>
                <p className="text-xs font-bold text-slate-700 italic leading-snug">
                  &quot;Cuando algo cambie de repente, di en voz alta: «¡Me adapto y busco lo divertido!»&quot;
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-slate-100">
          <Link href={'/Adaptabilidad/page01'}>
            <button
              type="button"
              className="bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full flex items-center gap-2 transition cursor-pointer"
            >
              ← Atrás
            </button>
          </Link>

          <Link href={'/Adaptabilidad/page03'}>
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