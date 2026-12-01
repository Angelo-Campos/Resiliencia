'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function TecnicasDeAfrontamientoPage03() {
  const [pilarActivo, setPilarActivo] = useState<number>(1);
  const [puenteConstruido, setPuenteConstruido] = useState<boolean>(false);
  const [opcionMision, setOpcionMision] = useState<string | null>('B');

  const pilares = [
    {
      id: 1,
      titulo: '1. Caminar y pasear',
      frase: '"Caminar o pasear a mi mascota ayuda a distraerme y mejorar mi ánimo."',
      icono: '🐕',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    },
    {
      id: 2,
      titulo: '2. Correr y saltar',
      frase: '"Moverme con ritmo me ayuda a soltar tensiones y descargar emociones fuertes."',
      icono: '🏃',
      badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
    },
    {
      id: 3,
      titulo: '3. Fútbol y bicicleta',
      frase: '"Jugar fútbol o andar en bici me mantiene activo en vez de quedarme sentado."',
      icono: '⚽',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    },
    {
      id: 4,
      titulo: '4. Nadar y jugar en equipo',
      frase: '"Moverme con amigos o familia hace que ejercitarme sea más divertido."',
      icono: '🏊',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    },
  ];

  return (
    <div className="bg-[#f7f4ea] min-h-screen p-4 sm:p-6 flex flex-col justify-between items-center text-slate-800 font-sans select-none">
      <header className="w-full max-w-7xl flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-[#bd1e51] flex items-center justify-center text-white text-base shadow-sm">
            🎓
          </div>
          <span className="font-extrabold text-lg sm:text-xl text-[#bd1e51] tracking-tight">
            Cerebrito Aventuras
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link href={'/'}>
            <button
              type="button"
              className="bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs sm:text-sm px-4 py-2 rounded-full shadow-sm border border-slate-200 transition cursor-pointer"
            >
              Mapa de Temas
            </button>
          </Link>
          <Link href={'/'}>
            <button
              type="button"
              className="w-9 h-9 bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] rounded-full flex items-center justify-center shadow-sm transition cursor-pointer"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
              </svg>
            </button>
          </Link>
        </div>
      </header>

      <main className="w-full max-w-7xl bg-white rounded-[32px] p-6 sm:p-8 shadow-sm border border-slate-100 flex flex-col justify-between relative my-auto">
        <div className="flex items-center justify-between mb-6">
          <Link href={'/TAfrontamiento/page02'}>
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

        <div className="bg-[#faf8f3] rounded-2xl p-4 sm:p-5 border border-[#ede5d4] mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="bg-[#ede4fc] text-[#6b21a8] text-[10px] font-extrabold px-3 py-0.5 rounded-full">
                Subtema 2
              </span>
              <span className="text-[11px] font-bold text-[#6b21a8]">
                Energía en Movimiento
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight mb-1">
              11. Técnicas de afrontamiento — 2. Moverse y Jugar
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-3xl leading-relaxed">
              La actividad física distrae de situaciones estresantes, mejora el estado de ánimo y ayuda a descargar tensiones. ¡Lo importante es no quedarse sentado!
            </p>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 px-4 py-2.5 rounded-2xl text-center flex-shrink-0 shadow-2xs">
            <span className="text-base block mb-0.5">🏃‍♂️</span>
            <span className="block text-xs font-black text-emerald-900">4 Ritmos</span>
            <span className="text-[10px] font-bold text-emerald-700">Listos para moverte</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-6">
          <div className="lg:col-span-6 bg-[#fbfbfe] rounded-3xl p-5 border border-[#e8e6f5] shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2 mb-4">
                <div className="flex items-start gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-purple-100 text-[#6b21a8] flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                    🏃
                  </span>
                  <div>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                      HERRAMIENTA ACTIVA
                    </span>
                    <h3 className="font-black text-base text-slate-800 leading-tight">
                      El Circuito del Movimiento Feliz
                    </h3>
                  </div>
                </div>
                <span className="bg-[#ede4fc] text-[#6b21a8] text-[10px] font-extrabold px-3 py-1 rounded-full flex-shrink-0">
                  Interactúa
                </span>
              </div>

              <div className="w-full h-44 rounded-2xl bg-gradient-to-br from-emerald-100 via-teal-50 to-amber-100 border border-emerald-200/70 mb-4 relative overflow-hidden flex flex-col items-center justify-center p-4 shadow-inner">
                <div className="flex items-center gap-2 text-4xl mb-2">
                  <span>🌳</span>
                  <span>🏃</span>
                  <span>⚽</span>
                  <span>🚴</span>
                </div>
                <div className="bg-white/95 border border-slate-200/80 px-3.5 py-1.5 rounded-full shadow-2xs flex items-center gap-1.5">
                  <span className="text-xs text-purple-600">✦</span>
                  <span className="text-[11px] font-extrabold text-slate-700">
                    {puenteConstruido
                      ? '¡Tu cuerpo activo está soltando tensiones!'
                      : '¡Moverse con calma ayuda a descargar emociones fuertes!'}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-black text-slate-800">Mis 4 Ideas para Moverme:</span>
                <span className="text-[10px] font-bold text-slate-400">Toca cada idea para activarla</span>
              </div>

              <div className="flex flex-col gap-2.5 mb-4">
                {pilares.map((pilar) => {
                  const activo = pilarActivo === pilar.id;
                  return (
                    <div
                      key={pilar.id}
                      onClick={() => setPilarActivo(pilar.id)}
                      className={`p-3 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-3 ${
                        activo
                          ? 'bg-purple-50/80 border-purple-400 ring-2 ring-purple-200'
                          : 'bg-white border-slate-200/80 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-sm flex-shrink-0 ${pilar.badgeColor}`}>
                          {pilar.icono}
                        </div>
                        <div>
                          <h4 className="text-xs font-black text-slate-800">{pilar.titulo}</h4>
                          <p className="text-[11px] text-slate-500 font-medium italic">{pilar.frase}</p>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black flex-shrink-0 ${
                        activo ? 'bg-[#6366f1] text-white' : 'bg-slate-100 text-slate-400'
                      }`}>
                        {activo ? '✓' : '›'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPuenteConstruido(!puenteConstruido)}
              className="w-full bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-slate-900 font-extrabold text-xs py-3 rounded-2xl shadow-2xs transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>🏃</span>
              <span>{puenteConstruido ? '¡Movimiento Activado!' : '¡Activar Mi Movimiento del Día!'}</span>
              <span>✦</span>
            </button>
          </div>

          <div className="lg:col-span-6 bg-[#faf8f5] rounded-3xl p-5 border border-[#f0ece1] shadow-2xs flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5">
                <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                  🎯
                </span>
                <div>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                    TOMA DE DECISIONES
                  </span>
                  <h3 className="font-black text-base text-slate-800 leading-tight">
                    El Reto de Soltar la Tensión
                  </h3>
                </div>
              </div>
              <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-3 py-1 rounded-full flex-shrink-0">
                Desafío
              </span>
            </div>

            <div className="bg-[#f4f1fc] border border-[#e3dbf7] rounded-2xl p-3.5">
              <span className="text-[10px] font-black text-[#4f46e5] uppercase tracking-wider flex items-center gap-1 mb-1">
                <span>📋</span> Situación para resolver:
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-700 leading-relaxed">
                &quot;Llevas horas sentado y sientes ganas de enojarte o inquietud por algo que salió mal. ¿Qué haces para moverte?&quot;
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <div
                onClick={() => setOpcionMision('A')}
                className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-start justify-between gap-3 ${
                  opcionMision === 'A'
                    ? 'bg-amber-50/80 border-amber-400 ring-2 ring-amber-200'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div>
                  <span className="text-xs font-black text-slate-800 block mb-0.5">Opción A</span>
                  <p className="text-xs text-slate-700 font-semibold italic mb-1">
                    &quot;Quedarme pegado al asiento rumiando el enojo sin moverme.&quot;
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium">
                    Resultado: La tensión se queda acumulada en el cuerpo.
                  </p>
                </div>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center text-[10px] font-black flex-shrink-0 mt-0.5 ${
                  opcionMision === 'A' ? 'bg-amber-500 border-amber-500 text-white' : 'border-slate-300 text-transparent'
                }`}>
                  ✓
                </div>
              </div>

              <div
                onClick={() => setOpcionMision('B')}
                className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-start justify-between gap-3 ${
                  opcionMision === 'B'
                    ? 'bg-emerald-50/90 border-emerald-400 ring-2 ring-emerald-300'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span className="text-xs font-black text-slate-800">Opción B</span>
                    <span className="bg-emerald-200 text-emerald-900 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                      ✦ ¡Movimiento que Calma!
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 font-semibold italic mb-1.5">
                    &quot;Salir a caminar, saltar, pasear a la mascota o jugar un rato con amigos para cambiar de aire.&quot;
                  </p>
                  <p className="text-[10px] font-extrabold text-emerald-700">
                    ¡Excelente! Moverte ayuda a calmar y mejorar tu ánimo.
                  </p>
                </div>
                <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black flex-shrink-0 mt-0.5 ${
                  opcionMision === 'B' ? 'bg-emerald-500 text-white' : 'border border-slate-300 text-transparent'
                }`}>
                  ✓
                </div>
              </div>

              <div
                onClick={() => setOpcionMision('C')}
                className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-start justify-between gap-3 ${
                  opcionMision === 'C'
                    ? 'bg-rose-50/80 border-rose-400 ring-2 ring-rose-200'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div>
                  <span className="text-xs font-black text-slate-800 block mb-0.5">Opción C</span>
                  <p className="text-xs text-slate-700 font-semibold italic mb-1">
                    &quot;Descargar el enojo empujando o golpeando algo.&quot;
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium">
                    Resultado: Lastima a otros o daña cosas sin resolver el malestar.
                  </p>
                </div>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center text-[10px] font-black flex-shrink-0 mt-0.5 ${
                  opcionMision === 'C' ? 'bg-rose-500 border-rose-500 text-white' : 'border-slate-300 text-transparent'
                }`}>
                  ✓
                </div>
              </div>
            </div>

            <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-3 flex items-center gap-3 shadow-2xs">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm flex-shrink-0">
                🏆
              </div>
              <div>
                <span className="text-[9px] font-black text-emerald-700 uppercase tracking-wider block">
                  ¡LOGRO DESBLOQUEADO!
                </span>
                <p className="text-xs font-black text-slate-800">Medalla: Motor de Alegría</p>
                <p className="text-[10px] font-bold text-emerald-700">+25 Resili-Puntos ganados</p>
              </div>
            </div>

            <div className="bg-[#f4f1fc] border border-[#e3dbf7] rounded-2xl p-3.5 flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-[#4f46e5] text-white flex items-center justify-center text-base flex-shrink-0 shadow-2xs">
                🧠
              </div>
              <div>
                <span className="text-[10px] font-black text-[#4f46e5] uppercase tracking-wider block mb-0.5">
                  CONSEJO DE CEREBRITO
                </span>
                <p className="text-xs font-bold text-slate-700 italic leading-snug">
                  &quot;Caminar, correr, nadar o jugar te ayuda a soltar tensiones y volver con mejor ánimo.&quot;
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-slate-100">
          <Link href={'/TAfrontamiento/page02'}>
            <button
              type="button"
              className="bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full flex items-center gap-2 transition cursor-pointer"
            >
              ← Atrás
            </button>
          </Link>

          <Link href={'/TAfrontamiento/page04'}>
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
