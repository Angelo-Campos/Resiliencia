'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function TecnicasDeAfrontamientoPage02() {
  const [lenteActivo, setLenteActivo] = useState<number>(1);
  const [lupaActivada, setLupaActivada] = useState<boolean>(false);
  const [opcionMision, setOpcionMision] = useState<string | null>('A');

  const lentes = [
    {
      id: 1,
      titulo: '1. Frutas y verduras coloridas',
      descripcion:
        'Acompañar las comidas con frutas y verduras llenas de color, como naranja, mandarina, fresa, zanahoria o brócoli, ayuda a cuidar el cuerpo y nos da vitamina C para estar fuertes.',
      frase: 'Hábito de energía: «Un plato con colores me ayuda a sentirme bien y con fuerza».',
      pista: 'Frutas y verduras llenas de color en el plato',
    },
    {
      id: 2,
      titulo: '2. Agua y buena energía diaria',
      descripcion:
        'Tomar agua y comer alimentos nutritivos en nuestras horas evita sentirnos cansados o pesados y ayuda a que nuestro ánimo esté más tranquilo.',
      frase: 'Hábito de energía: «Comer bien y tomar agua me mantiene listo para jugar».',
      pista: 'Agua fresca y comidas que dan buena energía',
    },
    {
      id: 3,
      titulo: '3. Grupos de alimentos para crecer',
      descripcion:
        'Combinar verduras y frutas, cereales y alimentos de origen animal o menestras hace que nuestro organismo esté mejor preparado frente a los días agitados.',
      frase: 'Hábito de energía: «Mi cuerpo crece fuerte cuando como variado y sano».',
      pista: 'Un plato variado con frutas, verduras, cereales y proteínas',
    },
  ];

  const lenteActual = lentes[lenteActivo - 1];

  return (
    <div className="bg-[#f7f4ea] min-h-screen p-4 sm:p-6 flex flex-col justify-between items-center text-slate-800 font-sans select-none">
      <main className="w-full max-w-7xl bg-white rounded-[32px] p-6 sm:p-8 shadow-sm border border-slate-100 flex flex-col justify-between relative my-auto">
        <div className="flex items-center justify-between mb-6">
          <Link href={'/TAfrontamiento/page01'}>
            <button className="w-9 h-9 bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] rounded-full flex items-center justify-center font-bold text-sm transition cursor-pointer">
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

        <div className="bg-[#faf8f3] rounded-2xl p-4 sm:p-5 border border-[#ede5d4] mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold text-slate-500 block mb-0.5">
              11. Técnicas de afrontamiento —
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-[#4f46e5] tracking-tight mb-1">
              1. Comer Bien
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-3xl leading-relaxed">
              Aprende cómo una buena alimentación prepara a tu cuerpo, cuida tus defensas con vitamina C y ayuda a que tu estado de ánimo esté mejor frente al estrés.
            </p>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 px-4 py-2.5 rounded-2xl flex items-center gap-2.5 flex-shrink-0 shadow-2xs">
            <div className="w-8 h-8 rounded-full bg-emerald-400 text-emerald-950 flex items-center justify-center text-sm shadow-2xs">
              🥗
            </div>
            <div>
              <span className="block text-[10px] font-extrabold text-emerald-700">
                Misión en curso
              </span>
              <span className="text-xs font-black text-slate-800">
                Exploradores de la Buena Mesa
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-6">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="bg-[#fbfbfe] rounded-3xl p-5 border border-[#e8e6f5] shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-sm">
                      🍊
                    </span>
                    <h3 className="font-black text-sm text-slate-800">El Laboratorio de la Energía Sana</h3>
                  </div>
                  <span className="bg-[#ede4fc] text-[#6b21a8] text-[10px] font-extrabold px-3 py-1 rounded-full">
                    {lupaActivada ? '¡Plato saludable activado!' : 'Plato listo para explorar'}
                  </span>
                </div>

                <div className="w-full h-44 rounded-2xl bg-gradient-to-br from-amber-50 via-orange-50 to-emerald-50 border border-amber-200/70 mb-4 relative overflow-hidden flex flex-col items-center justify-center p-4 shadow-inner">
                  <div className="flex items-center gap-3 text-5xl mb-2">
                    <span>🍊</span>
                    <span className={`transition-transform duration-300 ${lupaActivada ? 'scale-125' : ''}`}>🥦</span>
                    <span>🍓</span>
                  </div>
                  <div className="bg-white/95 border border-slate-200/80 px-3.5 py-1.5 rounded-full shadow-2xs flex items-center gap-1.5">
                    <span className="text-xs">💡</span>
                    <span className="text-[11px] font-extrabold text-slate-700">
                      Pista actual: {lenteActual.pista}
                    </span>
                  </div>
                </div>

                <p className="text-xs font-bold text-slate-600 mb-2">
                  Elige una pista para descubrir cómo comer bien:
                </p>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <button
                    onClick={() => setLenteActivo(1)}
                    className={`py-2 px-2 rounded-full text-xs font-extrabold transition flex items-center justify-center gap-1.5 border cursor-pointer ${
                      lenteActivo === 1
                        ? 'bg-[#6366f1] text-white border-[#6366f1] shadow-2xs'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <span>🍊</span> 1. Colores
                  </button>
                  <button
                    onClick={() => setLenteActivo(2)}
                    className={`py-2 px-2 rounded-full text-xs font-extrabold transition flex items-center justify-center gap-1.5 border cursor-pointer ${
                      lenteActivo === 2
                        ? 'bg-[#6366f1] text-white border-[#6366f1] shadow-2xs'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <span>💧</span> 2. Agua
                  </button>
                  <button
                    onClick={() => setLenteActivo(3)}
                    className={`py-2 px-2 rounded-full text-xs font-extrabold transition flex items-center justify-center gap-1.5 border cursor-pointer ${
                      lenteActivo === 3
                        ? 'bg-[#6366f1] text-white border-[#6366f1] shadow-2xs'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <span>🍽️</span> 3. Grupos
                  </button>
                </div>

                <div className="bg-[#f4f1fc] border border-[#e3dbf7] rounded-2xl p-4 mb-4">
                  <h4 className="font-black text-xs text-[#4f46e5] mb-1.5 flex items-center gap-1.5">
                    <span>🌿</span> {lenteActual.titulo}
                  </h4>
                  <p className="text-xs text-slate-700 font-medium leading-relaxed mb-3">
                    {lenteActual.descripcion}
                  </p>
                  <div className="bg-white border border-purple-100 rounded-xl px-3 py-2 text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
                    <span className="text-emerald-600">✔</span>
                    <span>{lenteActual.frase}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setLupaActivada(!lupaActivada)}
                className="w-full bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-slate-900 font-extrabold text-xs py-3 rounded-2xl shadow-2xs transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>🍎</span> {lupaActivada ? '¡Hábito de Buena Alimentación Activado!' : '¡Activar Mi Hábito de Comer Bien!'} <span>⚡</span>
              </button>
            </div>

            <div className="bg-[#faf8f3] border border-[#ede5d4] rounded-2xl p-3.5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-sm flex-shrink-0">
                🍋
              </div>
              <p className="text-xs font-semibold text-slate-600 leading-snug">
                Recuerda el truco de la vitamina C: tener buena reserva en alimentos naturales ayuda a cuidar nuestras defensas cuando hay tensión o cansancio.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="bg-[#faf8f5] rounded-3xl p-5 border border-[#f0ece1] shadow-2xs">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-[#4f46e5] text-white flex items-center justify-center text-xs">
                    🎯
                  </span>
                  <h3 className="font-black text-sm text-slate-800">Misión Interactiva: La Lonchera y la Cena</h3>
                </div>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-1 rounded-full">
                  ✪ +25 PTS
                </span>
              </div>

              <div className="bg-[#f4f1fc] border border-[#e3dbf7] rounded-2xl p-3.5 mb-4">
                <span className="text-[10px] font-black text-[#4f46e5] uppercase tracking-wider block mb-1">
                  SITUACIÓN DE AVENTURA
                </span>
                <p className="text-xs sm:text-sm font-bold text-slate-700 leading-relaxed">
                  Hoy tuviste un día movido en el cole y tienes hambre. ¿Qué eliges para cuidar tu cuerpo y tu ánimo?
                </p>
              </div>

              <div className="flex flex-col gap-2.5 mb-4">
                <div
                  onClick={() => setOpcionMision('A')}
                  className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-start gap-3 ${
                    opcionMision === 'A'
                      ? 'bg-emerald-50/90 border-emerald-400 ring-2 ring-emerald-300'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    opcionMision === 'A' ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {opcionMision === 'A' ? '✓' : 'A'}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <span className="text-xs font-black text-slate-800">Opción A</span>
                      <span className="bg-emerald-200 text-emerald-900 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                        ¡Elección Saludable!
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 font-semibold leading-snug">
                      Comer fruta fresca, verduras o un plato nutritivo y tomar agua para recargar mi cuerpo y sentirme de buen humor.
                    </p>
                  </div>
                </div>

                <div
                  onClick={() => setOpcionMision('B')}
                  className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-start gap-3 ${
                    opcionMision === 'B'
                      ? 'bg-rose-50 border-rose-400 ring-2 ring-rose-300'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    opcionMision === 'B' ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    ✕
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                      <span className="text-xs font-black text-slate-800">Opción B</span>
                      <span className="text-[11px] font-bold text-slate-500">Solo dulces sin parar</span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium leading-snug">
                      Comer muchos dulces y no probar nada de fruta ni comida nutritiva.
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      No ayuda a mantener una energía sana ni cuida bien el cuerpo.
                    </p>
                  </div>
                </div>

                <div
                  onClick={() => setOpcionMision('C')}
                  className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-start gap-3 ${
                    opcionMision === 'C'
                      ? 'bg-amber-50 border-amber-400 ring-2 ring-amber-300'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    opcionMision === 'C' ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    C
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                      <span className="text-xs font-black text-slate-800">Opción C</span>
                      <span className="text-[11px] font-bold text-slate-500">Quedarse sin comer</span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium leading-snug">
                      No comer nada aunque tenga hambre y esté cansado.
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Sin alimento el cuerpo tiene menos fuerzas para afrontar el día.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#fef3c7] border border-[#fde68a] rounded-2xl p-3 flex items-center justify-between mb-3 shadow-2xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-amber-400 text-amber-950 flex items-center justify-center text-sm shadow-2xs">
                    🏆
                  </div>
                  <div>
                    <span className="text-[9px] font-black text-amber-800 uppercase tracking-wider block">
                      ¡INSIGNIA CONSEGUIDA!
                    </span>
                    <p className="text-xs font-black text-slate-800">Escudo de Buena Alimentación</p>
                    <p className="text-[10px] font-bold text-amber-900">+25 Resili-Puntos ganados para tu cofre</p>
                  </div>
                </div>
                <span className="text-amber-700 font-black text-sm">‹</span>
              </div>

              <div className="bg-[#f4f1fc] border border-[#e3dbf7] rounded-2xl p-3.5 flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#6366f1] text-white flex items-center justify-center text-base flex-shrink-0 shadow-2xs">
                  🦝
                </div>
                <div>
                  <span className="text-[10px] font-black text-[#4f46e5] uppercase tracking-wider block mb-0.5">
                    Consejo de Tobi el Mapache Curioso:
                  </span>
                  <p className="text-xs font-bold text-slate-700 italic leading-snug">
                    &quot;Cuando alimentas bien tu cuerpo, tu organismo está más listo para enfrentar los días difíciles con mejor ánimo.&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-slate-100">
          <Link href={'/TAfrontamiento/page01'}>
            <button className="bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full flex items-center gap-2 transition cursor-pointer">
              ← Atrás
            </button>
          </Link>

          <Link href={'/TAfrontamiento/page03'}>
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
