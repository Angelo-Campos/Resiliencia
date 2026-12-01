'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function AdaptabilidadPage04() {
  const [preguntaActiva, setPreguntaActiva] = useState<number>(1);
  const [mapaDesplegado, setMapaDesplegado] = useState<boolean>(false);
  const [opcionMision, setOpcionMision] = useState<string | null>('B');

  const preguntas = [
    {
      id: 1,
      titulo: '¿Qué puedo aprender de esta sorpresa?',
      descripcion:
        'En vez de pensar "¿Por qué a mí?", cambiamos la pregunta para hallar un tesoro escondido.',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    },
    {
      id: 2,
      titulo: '¿Qué cosas geniales y nuevas puedo probar?',
      descripcion:
        'Un sabor de comida distinto, una mesa nueva, o juegos divertidos en otro rincón del aula.',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    },
    {
      id: 3,
      titulo: '¿A quién puedo invitar a descubrir esto conmigo?',
      descripcion:
        'Buscar apoyo de amigos o de la maestra para compartir la emoción del descubrimiento.',
      badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    },
  ];

  return (
    <div className="bg-[#f7f4ea] min-h-screen p-4 sm:p-6 flex flex-col justify-between items-center text-slate-800 font-sans select-none">

      <main className="w-full max-w-7xl bg-white rounded-[32px] p-6 sm:p-8 shadow-sm border border-slate-100 flex flex-col justify-between relative my-auto">
        <div className="flex items-center justify-between mb-6">
          <Link href={'/Adaptabilidad/page03'}>
            <button
              type="button"
              className="w-9 h-9 bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] rounded-full flex items-center justify-center font-bold text-sm transition cursor-pointer"
            >
              ←
            </button>
          </Link>

          <div className="flex items-center gap-3 bg-[#f1eff8] px-4 py-1.5 rounded-full">
            <span className="font-extrabold text-xs text-slate-700">
              04 <span className="font-normal text-slate-400">/ 06</span>
            </span>
            <div className="w-24 h-2 bg-white rounded-full overflow-hidden p-0.5 shadow-inner">
              <div className="w-4/6 h-full bg-[#bd1e51] rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight mb-1">
            11. Adaptabilidad frente a la incertidumbre —{' '}
            <span className="text-[#4f46e5]">3. El Mapa de Curiosidad</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-3xl leading-relaxed">
            Cuando no sabemos qué va a pasar, la incertidumbre puede asustar un poco. Pero si nos ponemos las gafas de la curiosidad, ¡todo se convierte en una emocionante aventura!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-6">
          <div className="lg:col-span-6 bg-[#fbfbfe] rounded-3xl p-5 border border-[#e8e6f5] shadow-2xs flex flex-col justify-between">
            <div>
              <div className="w-full h-52 rounded-2xl bg-gradient-to-br from-purple-100 via-emerald-50 to-amber-100 border border-purple-200/70 mb-4 relative overflow-hidden flex flex-col items-center justify-between p-3 shadow-inner">
                <div className="w-full flex items-center justify-between gap-2">
                  <span className="bg-white/95 text-slate-600 text-[9px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs border border-slate-200/60">
                    11. Adaptabilidad — 3. El Mapa de Curiosidad
                  </span>
                  <span className="bg-emerald-50 text-emerald-700 text-[9px] font-extrabold px-2.5 py-0.5 rounded-full shadow-2xs border border-emerald-200">
                    🗺️ El Territorio de lo Nuevo
                  </span>
                </div>

                <div className="flex items-center gap-3 text-4xl">
                  <span>🌲</span>
                  <span>🗺️</span>
                  <span>🧒</span>
                  <span>✨</span>
                </div>

                <div className="w-full flex justify-end">
                  <span className="bg-amber-300/95 text-amber-950 text-[9px] font-black px-3 py-1 rounded-full shadow-2xs border border-amber-400">
                    🔍 ¡Modo Detective Activado!
                  </span>
                </div>
              </div>

              <div className="mb-3">
                <h3 className="font-black text-sm text-slate-800 flex items-center gap-1.5 mb-0.5">
                  <span>🗺️</span> Las 3 Preguntas del Explorador Curioso
                </h3>
                <p className="text-[11px] text-slate-500 font-medium leading-snug">
                  Antes de preocuparte cuando algo cambia, saca tu lupa mental y hazte estas tres preguntas mágicas:
                </p>
              </div>

              <div className="flex flex-col gap-3 mb-4">
                {preguntas.map((pregunta) => {
                  const activa = preguntaActiva === pregunta.id;
                  return (
                    <div
                      key={pregunta.id}
                      onClick={() => setPreguntaActiva(pregunta.id)}
                      className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-start gap-3 ${
                        activa
                          ? 'bg-purple-50/70 border-purple-300 ring-2 ring-purple-200'
                          : 'bg-white border-slate-200/80 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full border text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5 ${pregunta.badgeColor}`}
                      >
                        {pregunta.id}
                      </span>
                      <div>
                        <h4 className="text-xs font-black text-slate-800 mb-0.5">
                          {pregunta.titulo}
                        </h4>
                        <p className="text-[11px] text-slate-600 font-medium leading-snug">
                          {pregunta.descripcion}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMapaDesplegado(!mapaDesplegado)}
              className="w-full bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-slate-900 font-extrabold text-xs py-3 rounded-2xl shadow-2xs transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>🗺️</span>
              <span>
                {mapaDesplegado
                  ? '¡Mapa de la Curiosidad Desplegado!'
                  : '¡Desplegar Mi Mapa de la Curiosidad!'}
              </span>
              <span>🔍</span>
            </button>
          </div>

          <div className="lg:col-span-6 bg-[#faf8f5] rounded-3xl p-5 border border-[#f0ece1] shadow-2xs flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-[#4f46e5] text-white flex items-center justify-center text-xs font-black">
                  ♟️
                </span>
                <div>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
                    DESAFÍO PRÁCTICO
                  </span>
                  <h3 className="font-black text-sm text-slate-800">
                    Misión del Primer Día: Cambio de Asiento
                  </h3>
                </div>
              </div>
              <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2.5 py-1 rounded-full">
                ✪ +25 Pts
              </span>
            </div>

            <div className="bg-[#f4f1fc] border border-[#e3dbf7] rounded-2xl p-3.5">
              <span className="text-[10px] font-black text-[#4f46e5] flex items-center gap-1 mb-1">
                <span>📋</span> La Situación:
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-700 leading-relaxed">
                &quot;La maestra te cambió de sitio y hoy te sientas al lado de un compañero nuevo que casi no habla. ¿Cómo miras esta situación con curiosidad?&quot;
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
                <div>
                  <p className="text-xs font-extrabold text-slate-800">
                    Mirar al suelo y cruzarse de brazos todo el día.
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium">
                    Cierras tu mapa y te quedas con el enojo.
                  </p>
                </div>
              </div>

              <div
                onClick={() => setOpcionMision('B')}
                className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-start gap-3 ${
                  opcionMision === 'B'
                    ? 'bg-emerald-50/90 border-emerald-400 ring-2 ring-emerald-300'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-emerald-500 text-white text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                  ✓
                </span>
                <div>
                  <span className="inline-block bg-emerald-200 text-emerald-950 text-[9px] font-black px-2 py-0.5 rounded-full mb-1">
                    ¡Actitud Curiosa y Valiente!
                  </span>
                  <p className="text-xs font-black text-slate-800 leading-snug mb-1">
                    Sonreír, decirle &quot;¡Hola, me llamo Lucas!&quot; y preguntarle cuál es su dinosaurio o dibujo animado favorito.
                  </p>
                  <p className="text-[11px] font-extrabold text-emerald-700">
                    ¡Usas tus gafas mágicas para descubrir a un posible nuevo mejor amigo!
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
                <div>
                  <p className="text-xs font-extrabold text-slate-800">
                    Pedir a gritos que me regresen a mi sitio de siempre.
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium">
                    El miedo toma el timón y perdemos la oportunidad de jugar.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#fef3c7] border border-[#fde68a] rounded-2xl p-3 flex items-center justify-between gap-2 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-amber-400 text-amber-950 flex items-center justify-center text-sm flex-shrink-0 shadow-2xs">
                  🏆
                </div>
                <div>
                  <span className="text-[10px] font-black text-slate-800 block">
                    Insignia Obtenida
                  </span>
                  <p className="text-xs font-black text-slate-800">
                    Gran Explorador de Sorpresas
                  </p>
                  <p className="text-[10px] font-bold text-amber-900">
                    (+25 Resili-Puntos)
                  </p>
                </div>
              </div>
              <span className="bg-amber-200 text-amber-950 text-[10px] font-black px-2.5 py-1 rounded-full flex-shrink-0">
                ✦ ¡Desbloqueado!
              </span>
            </div>

            <div className="bg-[#f4f1fc] border border-[#e3dbf7] rounded-2xl p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#6366f1] text-white flex items-center justify-center text-sm flex-shrink-0 shadow-2xs">
                  🧠
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                    <span className="text-[10px] font-black text-[#4f46e5]">
                      Cerebrito te dice al oído:
                    </span>
                    <span className="bg-purple-200 text-purple-900 text-[9px] font-black px-2 py-0.5 rounded-full">
                      Consejo Sabio
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-700 italic leading-snug">
                    &quot;La curiosidad es la llave mágica que convierte el miedo en diversión.&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-slate-100">
          <Link href={'/Adaptabilidad/page03'}>
            <button
              type="button"
              className="bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full flex items-center gap-2 transition cursor-pointer"
            >
              ← Atrás
            </button>
          </Link>

          <Link href={'/Adaptabilidad/page05'}>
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