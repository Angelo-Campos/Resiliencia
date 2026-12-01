'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function AdaptabilidadPage01() {
  const [pasoSeleccionado, setPasoSeleccionado] = useState<number | null>(null);
  const [retoSeleccionado, setRetoSeleccionado] = useState<string | null>(null);

  const pasos = [
    {
      id: 1,
      badge: 'Paso 1',
      badgeEstilo: 'bg-emerald-100 text-emerald-800',
      iconoTop: '⚡',
      etiquetaImg: '🌪️ Cambios y dudas',
      titulo: '1. Cambio e Incertidumbre',
      subtitulo: 'Cuando lo inesperado genera estrés',
      descripcion:
        'Si algo cambia de golpe o no sabemos qué pasará, podemos sentir dudas o nervios. Notar qué nos inquieta es el primer paso.',
      botonEstilo: 'bg-emerald-500 hover:bg-emerald-600 text-white',
      bordeActivo: 'border-emerald-400 ring-2 ring-emerald-200',
      fondoImg: 'from-emerald-100 via-teal-50 to-lime-100',
      emojiEscena: '🌦️',
    },
    {
      id: 2,
      badge: 'Paso 2',
      badgeEstilo: 'bg-amber-100 text-amber-800',
      iconoTop: '💡',
      etiquetaImg: '✨ Pensar distinto',
      titulo: '2. Cambiar el Pensamiento',
      subtitulo: 'Reestructuración cognitiva y flexibilidad',
      descripcion:
        'En vez de pensar «no podré», buscamos ideas más realistas y cambiamos el plan si hace falta para resolver lo que toca.',
      botonEstilo: 'bg-amber-500 hover:bg-amber-600 text-white',
      bordeActivo: 'border-amber-400 ring-2 ring-amber-200',
      fondoImg: 'from-amber-100 via-yellow-50 to-orange-100',
      emojiEscena: '🧩',
    },
    {
      id: 3,
      badge: 'Paso 3',
      badgeEstilo: 'bg-purple-100 text-purple-800',
      iconoTop: '🌬️',
      etiquetaImg: '🌿 Calma y acción',
      titulo: '3. Calma y Soluciones',
      subtitulo: 'Regulación emocional y soluciones',
      descripcion:
        'Respirar despacio y cuidar lo que sentimos nos ayuda a pensar con claridad y buscar salidas prácticas frente al reto.',
      botonEstilo: 'bg-[#6d28d9] hover:bg-[#5b21b6] text-white',
      bordeActivo: 'border-purple-400 ring-2 ring-purple-200',
      fondoImg: 'from-purple-100 via-indigo-50 to-sky-100',
      emojiEscena: '🧭',
    },
    {
      id: 4,
      badge: 'Paso 4',
      badgeEstilo: 'bg-indigo-100 text-indigo-800',
      iconoTop: '🌱',
      etiquetaImg: '🚀 Aprender y crecer',
      titulo: '4. Fuerza para Crecer',
      subtitulo: 'Adaptabilidad y resiliencia',
      descripcion:
        'Adaptarnos nos ayuda a aprender de cada experiencia, tolerar mejor la incertidumbre y seguir adelante con confianza.',
      botonEstilo: 'bg-[#4f46e5] hover:bg-[#4338ca] text-white',
      bordeActivo: 'border-indigo-400 ring-2 ring-indigo-200',
      fondoImg: 'from-sky-100 via-cyan-50 to-emerald-100',
      emojiEscena: '🌱',
    },
  ];

  const opcionesReto = [
    { id: 'respirar', label: '🌬️ Respirar y calmarme', icono: '🌬️' },
    { id: 'nuevo_plan', label: '🧩 Armar otro plan', icono: '🧩' },
    { id: 'pedir_ayuda', label: '🤝 Pedir apoyo y probar', icono: '🤝' },
  ];

  return (
    <div className="bg-[#f7f4ea] min-h-screen p-4 sm:p-6 flex flex-col justify-between items-center text-slate-800 font-sans select-none">

      <main className="w-full max-w-7xl bg-white rounded-[32px] p-6 sm:p-8 shadow-sm border border-slate-100 flex flex-col justify-between relative my-auto">
        <div className="flex items-center justify-between mb-6">
          <Link href={'/'}>
            <button
              type="button"
              className="w-9 h-9 bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] rounded-full flex items-center justify-center font-bold text-sm transition cursor-pointer"
            >
              ←
            </button>
          </Link>

          <div className="flex items-center gap-3 bg-[#f1eff8] px-4 py-1.5 rounded-full">
            <span className="font-extrabold text-xs text-slate-700">
              01 <span className="font-normal text-slate-400">/ 06</span>
            </span>
            <div className="w-24 h-2 bg-white rounded-full overflow-hidden p-0.5 shadow-inner">
              <div className="w-1/6 h-full bg-[#bd1e51] rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="mb-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-black text-amber-600 uppercase tracking-wider flex items-center gap-1 mb-1">
              <span>🟡</span> APRENDER A ADAPTARSE
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight mb-1">
              12. Adaptabilidad frente a la incertidumbre
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-3xl leading-relaxed">
              Aprende cómo los cambios y lo inesperado pueden generar estrés y qué estrategias ayudan a adaptarse y fortalecer la resiliencia.
            </p>
          </div>

          <button
            type="button"
            className="bg-white hover:bg-slate-50 text-slate-700 font-extrabold text-xs px-4 py-2 rounded-full border border-slate-200 shadow-2xs transition flex items-center gap-1.5 flex-shrink-0 cursor-pointer"
          >
            <span>🔊</span> Escuchar con voz amiga
          </button>
        </div>

        <div className="bg-gradient-to-r from-indigo-50/80 via-purple-50/70 to-emerald-50/80 rounded-3xl p-4 sm:p-5 border border-purple-100/80 mb-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xs">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="relative flex-shrink-0">
              <div className="w-20 h-24 rounded-2xl bg-gradient-to-b from-emerald-200 to-teal-100 border-2 border-white shadow-sm flex items-center justify-center text-4xl">
                🦎
              </div>
              <span className=" -mt-2 inline-block bg-emerald-600 text-white text-[9px] font-black px-2.5 py-0.5 rounded-full shadow-2xs">
                ✦ Cerebrito
              </span>
            </div>

            <div>
              <span className="text-[10px] font-black text-[#6b21a8] block mb-0.5">
                ¡Mensaje secreto de hoy!
              </span>
              <p className="text-sm sm:text-base font-black text-slate-800 leading-snug mb-1">
                &quot;Cuando algo cambia o no está claro, sentir dudas es normal; adaptarnos nos ayuda a avanzar con calma y aprender.&quot;
              </p>
              <p className="text-xs text-slate-600 font-medium">
                Los cambios y la falta de certeza pueden generar tensión, pero podemos ajustar nuestros pensamientos, conductas y emociones para seguir creciendo.
              </p>
            </div>
          </div>

          <div className="bg-white/95 border border-slate-200/80 rounded-2xl px-4 py-3 text-center flex-shrink-0 shadow-2xs">
            <span className="text-[10px] font-bold text-slate-400 block mb-1">
              Progreso del Tema
            </span>
            <div className="flex items-center justify-center gap-1 mb-1">
              <span className="w-2 h-2 rounded-full bg-slate-200"></span>
              <span className="w-2 h-2 rounded-full bg-slate-200"></span>
              <span className="w-2 h-2 rounded-full bg-slate-200"></span>
              <span className="w-2 h-2 rounded-full bg-slate-200"></span>
            </div>
            <span className="text-xs font-black text-slate-800 block">0 de 4</span>
            <span className="text-[10px] font-semibold text-slate-400">completados</span>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3 px-1">
            <h2 className="text-sm sm:text-base font-black text-slate-800 flex items-center gap-1.5">
              <span>Elige tu próximo descubrimiento</span> <span>📖</span>
            </h2>
            <span className="text-[11px] font-semibold text-slate-400">
              Haz clic en cualquier tarjeta para abrir
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {pasos.map((paso) => {
              const activo = pasoSeleccionado === paso.id;
              return (
                <div
                  key={paso.id}
                  onClick={() => setPasoSeleccionado(paso.id)}
                  className={`bg-white rounded-3xl p-4 border transition cursor-pointer flex flex-col justify-between shadow-2xs ${
                    activo ? paso.bordeActivo : 'border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${paso.badgeEstilo}`}
                      >
                        {paso.badge}
                      </span>
                      <span className="text-sm">{paso.iconoTop}</span>
                    </div>

                    <div
                      className={`w-full h-28 rounded-2xl bg-gradient-to-br ${paso.fondoImg} border border-slate-100 mb-3 relative overflow-hidden flex items-center justify-center p-2`}
                    >
                      <span className="text-4xl">{paso.emojiEscena}</span>
                      <span className="absolute bottom-2 left-2 bg-white/95 text-slate-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-2xs border border-slate-200/60">
                        {paso.etiquetaImg}
                      </span>
                    </div>

                    <h3 className="font-black text-base text-slate-800 leading-snug mb-0.5">
                      {paso.titulo}
                    </h3>
                    <p className="text-[11px] font-extrabold text-slate-500 mb-2">
                      {paso.subtitulo}
                    </p>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed mb-4">
                      {paso.descripcion}
                    </p>
                  </div>

                  <Link href={'/Adaptabilidad/page02'} className="w-full">
                    <button
                      type="button"
                      className={`w-full font-extrabold text-xs py-2.5 rounded-xl shadow-2xs transition flex items-center justify-center gap-1.5 cursor-pointer ${paso.botonEstilo}`}
                    >
                      <span>Descubrir</span> <span>▷</span>
                    </button>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-[#f3fbf7] border border-emerald-200/80 rounded-2xl p-4 mb-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 shadow-2xs">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-base flex-shrink-0 mt-0.5">
              💡
            </div>
            <div>
              <span className="text-[9px] font-black text-emerald-800 uppercase tracking-wider block">
                MICRO-RETO DEL DÍA
              </span>
              <h3 className="text-xs sm:text-sm font-black text-slate-800 mb-0.5">
                ¿Qué haces cuando cambia un plan o una tarea sale distinta a lo esperado?
              </h3>
              <p className="text-[11px] text-slate-500 font-medium">
                Toca tu respuesta favorita para ganar 10 estrellas extra:
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            {opcionesReto.map((opcion) => {
              const seleccionada = retoSeleccionado === opcion.id;
              return (
                <button
                  key={opcion.id}
                  type="button"
                  onClick={() => setRetoSeleccionado(opcion.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-extrabold border transition flex items-center gap-1.5 cursor-pointer ${
                    seleccionada
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span>{opcion.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-slate-100">
          <Link href={'/'}>
            <button
              type="button"
              className="bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full flex items-center gap-2 transition cursor-pointer"
            >
              ← Atrás
            </button>
          </Link>

          <Link href={'/Adaptabilidad/page02'}>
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