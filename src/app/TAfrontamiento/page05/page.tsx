'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function TecnicasDeAfrontamientoPage05() {
  const [bateria, setBateria] = useState<number>(100);
  const [estacionActiva, setEstacionActiva] = useState<number | null>(null);
  const [opcionMision, setOpcionMision] = useState<string | null>('B');

  const estaciones = [
    {
      id: 1,
      titulo: 'Dormir bien y descansar',
      descripcion: 'Descansar por la noche y tomar pausas cortas ayuda a reponer fuerzas y manejar mejor el estrés.',
      accion: 'Recargar sueño →',
      icono: '🌙',
      colorAccion: 'text-teal-700',
    },
    {
      id: 2,
      titulo: 'Risa y alegría diaria',
      descripcion: 'Reír relaja el cuerpo, baja la tensión y mejora el ánimo frente a los días difíciles.',
      accion: 'Soltar con risa →',
      icono: '😄',
      colorAccion: 'text-amber-700',
    },
    {
      id: 3,
      titulo: 'Vasito de agua y respiro',
      descripcion: 'Beber agua fresca y respirar despacio calma el cuerpo cuando sientes cansancio o prisa.',
      accion: 'Refrescar cuerpo →',
      icono: '💧',
      colorAccion: 'text-emerald-700',
    },
    {
      id: 4,
      titulo: 'Chistes, juegos y risas',
      descripcion: 'Compartir una broma sana, un juego divertido o un abrazo alegre levanta el ánimo al instante.',
      accion: 'Activar sonrisa →',
      icono: '🤣',
      colorAccion: 'text-rose-700',
    },
  ];

  return (
    <div className="bg-[#f7f4ea] min-h-screen p-4 sm:p-6 flex flex-col justify-between items-center text-slate-800 font-sans select-none">
      <main className="w-full max-w-7xl bg-white rounded-[32px] p-6 sm:p-8 shadow-sm border border-slate-100 flex flex-col justify-between relative my-auto">
        <div className="flex items-center justify-between mb-6">
          <Link href={'/TAfrontamiento/page04'}>
            <button className="w-9 h-9 bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] rounded-full flex items-center justify-center font-bold text-sm transition cursor-pointer">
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

        <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold text-slate-500 block mb-0.5">
              Tema 11: Técnicas de afrontamiento
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight mb-1">
              4. Recarga de Energía y Risas
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-3xl leading-relaxed">
              Dormir bien repone tus fuerzas y reír ayuda a relajar el cuerpo y bajar el estrés. ¡Descansar y reír también te dan energía para seguir!
            </p>
          </div>

          <button
            type="button"
            className="bg-white hover:bg-slate-50 text-slate-700 font-extrabold text-xs px-4 py-2 rounded-full border border-slate-200 shadow-2xs transition flex items-center gap-1.5 flex-shrink-0 cursor-pointer"
          >
            <span>🔊</span> Escuchar la historia
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-6">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="bg-[#faf8f5] rounded-3xl p-4 border border-[#f0ece1] shadow-2xs flex flex-col sm:flex-row items-center gap-4">
              <div className="w-full sm:w-44 h-32 rounded-2xl bg-gradient-to-br from-indigo-100 via-purple-50 to-amber-100 border border-slate-200/70 relative overflow-hidden flex flex-col items-center justify-center p-2 flex-shrink-0">
                <span className="text-4xl">😄</span>
                <span className="absolute top-2 left-2 bg-white/95 text-purple-700 text-[9px] font-black px-2.5 py-0.5 rounded-full shadow-2xs border border-purple-100">
                  ✦ Sueño y Risa
                </span>
              </div>

              <div>
                <span className="text-[10px] font-extrabold text-emerald-700 flex items-center gap-1 mb-1">
                  <span>🌬️</span> Descansa bien... y suelta una risa
                </span>
                <h3 className="font-black text-sm text-slate-800 mb-1">
                  El Enchufe Mágico de Descanso y Risa
                </h3>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  Cuando estás cansado o tenso, dormir bien y reír con ganas ayudan a recargar tu energía y mejorar tu ánimo.
                </p>
              </div>
            </div>

            <div className="bg-[#fbfbfe] rounded-3xl p-4 border border-[#e8e6f5] shadow-2xs">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-black">
                    🔋
                  </div>
                  <div>
                    <h3 className="text-xs font-black text-slate-800">Tu Nivel de Batería y Alegría</h3>
                    <p className="text-[10px] text-slate-500 font-medium">Cargando con buen descanso y risas...</p>
                  </div>
                </div>
                <span className="text-xs font-black text-emerald-700">{bateria}% LLENA</span>
              </div>

              <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden p-0.5 mb-2">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 via-emerald-400 to-emerald-600 rounded-full transition-all duration-300"
                  style={{ width: `${bateria}%` }}
                ></div>
              </div>

              <div className="flex items-center justify-between text-[10px] font-bold">
                <button
                  type="button"
                  onClick={() => setBateria(20)}
                  className="text-slate-500 hover:text-slate-700 cursor-pointer"
                >
                  🪫 Modo Agotado
                </button>
                <button
                  type="button"
                  onClick={() => setBateria(60)}
                  className="text-amber-700 hover:text-amber-800 cursor-pointer"
                >
                  ⚡ Mitad de Día
                </button>
                <button
                  type="button"
                  onClick={() => setBateria(100)}
                  className="text-emerald-700 font-black hover:text-emerald-800 cursor-pointer"
                >
                  ¡Poder Completo!
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-black text-slate-800">4 Estaciones de Recarga y Risa</span>
                <span className="text-[10px] font-bold text-[#6b21a8]">Toca para probar una</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {estaciones.map((estacion) => {
                  const activa = estacionActiva === estacion.id;
                  return (
                    <div
                      key={estacion.id}
                      onClick={() => {
                        setEstacionActiva(estacion.id);
                        setBateria(100);
                      }}
                      className={`bg-[#fbfbfe] rounded-2xl p-3.5 border transition cursor-pointer flex flex-col justify-between shadow-2xs ${
                        activa ? 'border-purple-400 ring-2 ring-purple-200' : 'border-[#e8e6f5] hover:border-purple-200'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm">{estacion.icono}</span>
                          <span className="text-[10px] font-black text-slate-400">{estacion.id}</span>
                        </div>
                        <h4 className="text-xs font-black text-slate-800 mb-1">{estacion.titulo}</h4>
                        <p className="text-[10px] text-slate-600 font-medium leading-snug mb-2.5">
                          {estacion.descripcion}
                        </p>
                      </div>
                      <span className={`text-[10px] font-extrabold ${estacion.colorAccion}`}>
                        {estacion.accion}
                      </span>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setBateria(100)}
                className="w-full bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-slate-900 font-extrabold text-xs py-3 rounded-2xl shadow-2xs transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>😄</span>
                <span>🔋 ¡Cargar mi Batería con Descanso y Risas!</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#faf8f5] rounded-3xl p-5 border border-[#f0ece1] shadow-2xs flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-[#6b21a8] font-black text-[10px] uppercase tracking-wider flex items-center gap-1">
                <span>🎯</span> MISIÓN DE DECISIÓN
              </span>
              <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                Reto 4 de 4
              </span>
            </div>

            <h3 className="font-black text-base text-slate-800 -mt-2">
              El Reto de la Batería y la Risa
            </h3>

            <div className="bg-[#f4f1fc] border border-[#e3dbf7] rounded-2xl p-3.5">
              <span className="text-[10px] font-black text-[#4f46e5] flex items-center gap-1 mb-1">
                <span>🎯</span> Situación:
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-700 leading-relaxed">
                Has tenido un día largo y cansado, y sientes tensión o ganas de llorar por el agotamiento. ¿Qué haces?
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <div
                onClick={() => setOpcionMision('A')}
                className={`p-3 rounded-2xl border transition cursor-pointer flex items-start gap-2.5 ${
                  opcionMision === 'A'
                    ? 'bg-rose-50/80 border-rose-300 ring-2 ring-rose-200'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                  A
                </span>
                <div>
                  <p className="text-xs font-extrabold text-slate-800">
                    Gritarle a mis hermanos para descargar mi cansancio con ellos.
                  </p>
                  <p className="text-[10px] text-rose-600 font-semibold mt-0.5">
                    🪫 Gasta la poca batería que queda
                  </p>
                </div>
              </div>

              <div
                onClick={() => setOpcionMision('B')}
                className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-start gap-2.5 ${
                  opcionMision === 'B'
                    ? 'bg-emerald-50/90 border-emerald-400 ring-2 ring-emerald-300'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className={`w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  opcionMision === 'B' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  B
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span className="text-xs font-black text-slate-800">
                      Descansar y soltar una risa:
                    </span>
                    <span className="bg-emerald-200 text-emerald-950 text-[9px] font-black px-2 py-0.5 rounded-full">
                      ✦ ¡Guardián de Descanso y Risas!
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 font-semibold italic">
                    &quot;Descanso un momento, comparto un chiste o juego divertido y me preparo para dormir bien&quot;.
                  </p>
                </div>
              </div>

              <div
                onClick={() => setOpcionMision('C')}
                className={`p-3 rounded-2xl border transition cursor-pointer flex items-start gap-2.5 ${
                  opcionMision === 'C'
                    ? 'bg-amber-50/80 border-amber-300 ring-2 ring-amber-200'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                  C
                </span>
                <div>
                  <p className="text-xs font-extrabold text-slate-800">
                    Quedarme despierto hasta muy tarde mirando pantallas brillantes.
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium mt-0.5">
                    🔋 Descarga la batería al 0%
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-emerald-50/90 border border-emerald-200 rounded-2xl p-3 flex items-center gap-2.5">
              <span className="w-5 h-5 rounded-full bg-emerald-500 text-white text-[10px] font-black flex items-center justify-center flex-shrink-0">
                ✓
              </span>
              <p className="text-[11px] font-extrabold text-emerald-900 leading-snug">
                ¡Exacto! Dormir bien y reír relajan tu cuerpo, bajan el estrés y recargan tu energía.
              </p>
            </div>

            <div className="bg-[#fef3c7] border border-[#fde68a] rounded-2xl p-3.5 flex items-center gap-3 shadow-2xs">
              <div className="w-9 h-9 rounded-full bg-amber-400 text-amber-950 flex items-center justify-center text-xs font-black flex-shrink-0 shadow-2xs">
                +25
              </div>
              <div>
                <span className="text-[9px] font-black text-amber-800 uppercase tracking-wider block">
                  ⚡ RECOMPENSA DESBLOQUEADA
                </span>
                <p className="text-xs font-black text-slate-800">Maestro del Descanso y la Risa</p>
                <p className="text-[10px] font-bold text-amber-900">+25 Resili-Puntos ganados para tu cofre</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-[#4f46e5] via-[#6366f1] to-[#7c3aed] text-white rounded-2xl p-4 shadow-md relative overflow-hidden">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-amber-200 mb-1">
                <span>✪</span> ¡TEMA 11 COMPLETADO!
              </div>
              <p className="text-xs font-black tracking-wide mb-1">
                ✦ ¡HAS COMPLETADO LOS 4 HÁBITOS!
              </p>
              <p className="text-[11px] text-white/95 font-medium leading-relaxed">
                Ya exploraste Comer Bien, Moverse y Jugar, Tiempo Libre y Ocio, y Descanso y Risas. ¡La puerta dorada al Medallero se ha abierto!
              </p>
            </div>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-slate-100">
          <Link href={'/TAfrontamiento/page04'}>
            <button className="bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full flex items-center gap-2 transition cursor-pointer">
              ← Atrás
            </button>
          </Link>

          <Link href={'/TAfrontamiento/page06'}>
            <button className="bg-[#f39a1e] hover:bg-[#e08b12] text-white font-extrabold text-xs sm:text-sm px-8 py-2.5 rounded-full shadow-md transition flex items-center gap-2 cursor-pointer">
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
