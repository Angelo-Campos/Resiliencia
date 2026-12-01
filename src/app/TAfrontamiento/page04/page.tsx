'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function TecnicasDeAfrontamientoPage04() {
  const [frasesTransformadas, setFrasesTransformadas] = useState<number[]>([1, 2, 3]);
  const [encantamientoActivo, setEncantamientoActivo] = useState<boolean>(false);
  const [opcionMision, setOpcionMision] = useState<string | null>('B');

  const diccionario = [
    {
      id: 1,
      tormenta: '«¡Todo el día es trabajo y nada de recreo!»',
      magica: '«¡Reservar un rato de ocio me ayuda a recargarme y cambiar de aire!»',
    },
    {
      id: 2,
      tormenta: '«¡Estoy pegado a la pantalla sin descansar!»',
      magica: '«¡Disfrutar un pasatiempo o leer me da calma y alegría!»',
    },
    {
      id: 3,
      tormenta: '«¡Hacer algo solo por gusto es perder el tiempo!»',
      magica: '«¡Compartir tiempo libre con familia o amigos es cuidar mi bienestar!»',
    },
  ];

  const toggleFrase = (id: number) => {
    if (frasesTransformadas.includes(id)) {
      setFrasesTransformadas(frasesTransformadas.filter((item) => item !== id));
    } else {
      setFrasesTransformadas([...frasesTransformadas, id]);
    }
  };

  return (
    <div className="bg-[#f7f4ea] min-h-screen p-4 sm:p-6 flex flex-col justify-between items-center text-slate-800 font-sans select-none">
      <main className="w-full max-w-7xl bg-white rounded-[32px] p-6 sm:p-8 shadow-sm border border-slate-100 flex flex-col justify-between relative my-auto">
        <div className="flex items-center justify-between mb-6">
          <Link href={'/TAfrontamiento/page03'}>
            <button className="w-9 h-9 bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] rounded-full flex items-center justify-center font-bold text-sm transition cursor-pointer">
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

        <div className="bg-[#faf8f3] rounded-2xl p-4 sm:p-5 border border-[#ede5d4] mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block mb-0.5">
              11. TÉCNICAS DE AFRONTAMIENTO
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-[#4f46e5] tracking-tight mb-1">
              3. Tiempo Libre y Ocio
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-3xl leading-relaxed">
              Dedicar momentos a pasatiempos, juegos, lectura o salidas agradables ayuda a reducir el estrés y disfrutar de la vida con equilibrio.
            </p>
          </div>

          <div className="bg-emerald-50/90 border border-emerald-200 px-4 py-2.5 rounded-2xl flex items-center gap-2.5 flex-shrink-0 shadow-2xs">
            <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs">
              🎲
            </div>
            <div>
              <span className="block text-[11px] font-black text-emerald-900">
                Planes Activos
              </span>
              <span className="text-[11px] font-bold text-emerald-700">
                {frasesTransformadas.length} de 3 Listos
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-6">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="bg-[#fbfbfe] rounded-3xl p-4 border border-[#e8e6f5] shadow-2xs flex flex-col sm:flex-row items-center gap-4">
              <div className="w-full sm:w-40 h-32 rounded-2xl bg-gradient-to-br from-sky-100 via-amber-50 to-emerald-100 border border-slate-200/70 relative overflow-hidden flex flex-col items-center justify-center p-2 flex-shrink-0">
                <span className="text-4xl">🎨</span>
                <span className="absolute bottom-2 left-2 bg-white/95 text-[#6b21a8] text-[9px] font-black px-2.5 py-0.5 rounded-full shadow-2xs border border-purple-100">
                  ✦ Ocio Sano
                </span>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-[10px] font-extrabold text-slate-500 mb-1">
                  <span>✨</span> El Rincón del Tiempo Libre
                </div>
                <h3 className="font-black text-sm text-slate-800 mb-1">
                  El Secreto de Disfrutar el Momento
                </h3>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  Hacer lo que te gusta —como leer, armar rompecabezas, salir o compartir— te ayuda a soltar la tensión diaria. ¡Toca cada tarjeta para activar el plan!
                </p>
              </div>
            </div>

            <div className="bg-[#fbfbfe] rounded-3xl p-5 border border-[#e8e6f5] shadow-2xs flex flex-col gap-3">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm text-[#4f46e5]">⇄</span>
                  <h3 className="font-black text-sm text-slate-800">El Mapa de Ocio en Acción</h3>
                </div>
                <span className="text-[10px] font-bold text-slate-400">Pulsa para cambiar</span>
              </div>

              {diccionario.map((item) => {
                const estaTransformada = frasesTransformadas.includes(item.id);
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleFrase(item.id)}
                    className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-2xs cursor-pointer hover:border-purple-200 transition"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-black text-rose-500 flex items-center gap-1">
                        <span>△</span> Rutina Pesada
                      </span>
                      <span className="text-[10px] font-extrabold text-[#4f46e5] flex items-center gap-1">
                        <span>⇄</span> Toca para cambiar
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-700">
                        {item.tormenta}
                      </span>

                      <span className="text-slate-400 font-bold text-xs hidden sm:inline">→</span>

                      <div className={`px-3 py-1.5 rounded-xl border text-xs font-extrabold flex items-center gap-1.5 ${
                        estaTransformada
                          ? 'bg-emerald-50/90 border-emerald-200 text-emerald-900'
                          : 'bg-slate-50 border-slate-200 text-slate-500'
                      }`}>
                        <span className="text-emerald-600">🎲</span>
                        <span>{item.magica}</span>
                      </div>
                    </div>
                  </div>
                );
              })}

              <button
                onClick={() => setEncantamientoActivo(!encantamientoActivo)}
                className="w-full mt-1 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-slate-900 font-extrabold text-xs py-3 rounded-2xl shadow-2xs transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>✨</span>
                <span>{encantamientoActivo ? '¡Momento de Ocio Activado!' : '¡Activar Mi Momento de Ocio!'}</span>
                <span>✦</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#faf8f5] rounded-3xl p-5 border border-[#f0ece1] shadow-2xs flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-[#6b21a8] font-black text-[10px] uppercase tracking-wider flex items-center gap-1">
                <span>🎲</span> MISIÓN INTERACTIVA
              </span>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                +25 Puntos
              </span>
            </div>

            <h3 className="font-black text-base text-slate-800">
              El Reto del Tiempo Libre
            </h3>

            <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-2xs">
              <span className="text-[10px] font-black text-slate-600 flex items-center gap-1 mb-1">
                <span>🎯</span> Situación:
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-700 leading-relaxed">
                Terminaste tus tareas y tienes un rato libre en la tarde. ¿Qué eliges para desconectar y disfrutar?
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
                <span className="w-5 h-5 rounded-full bg-purple-100 text-purple-700 text-[10px] font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                  A
                </span>
                <div>
                  <p className="text-xs font-extrabold text-slate-800">
                    «Quedarme horas pegado a la pantalla sin cambiar de actividad».
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium">
                    No da un descanso variado ni renueva tanto el ánimo.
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
                  {opcionMision === 'B' ? '✓' : 'B'}
                </span>
                <div>
                  <p className="text-xs font-black text-slate-800 mb-1">
                    «Elegir un juego de mesa, leer un cuento, dibujar o compartir un paseo agradable».
                  </p>
                  <span className="inline-block bg-emerald-200 text-emerald-950 text-[9px] font-black px-2 py-0.5 rounded-full mb-1">
                    ✦ ¡Ocio que Recarga!
                  </span>
                  <p className="text-[10px] font-extrabold text-emerald-800">
                    Baja el estrés y te ayuda a disfrutar con bienestar.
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
                <span className="w-5 h-5 rounded-full bg-purple-100 text-purple-700 text-[10px] font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                  C
                </span>
                <div>
                  <p className="text-xs font-extrabold text-slate-800">
                    «Aburrirme y quejarme de que no hay nada que hacer».
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium">
                    Deja pasar un buen momento para disfrutar y relajarte.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#f4f1fc] border border-[#e3dbf7] rounded-2xl p-3 flex items-center gap-3 shadow-2xs">
              <div className="w-8 h-8 rounded-full bg-[#6366f1] text-white flex items-center justify-center text-xs flex-shrink-0">
                🏆
              </div>
              <div>
                <span className="text-[9px] font-black text-[#4f46e5] uppercase tracking-wider block">
                  ✦ Insignia Desbloqueada:
                </span>
                <p className="text-xs font-black text-slate-800">
                  Explorador del Tiempo Libre (+25 Resili-Puntos ganados)
                </p>
              </div>
            </div>

            <div className="bg-[#fdf2e9] border border-[#fbd5b5] rounded-2xl p-3.5 flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-amber-200 text-amber-900 flex items-center justify-center text-sm flex-shrink-0">
                🦝
              </div>
              <div>
                <span className="text-[10px] font-black text-[#b45309] uppercase tracking-wider block mb-0.5">
                  Consejo de Tobi el Mapache:
                </span>
                <p className="text-xs font-bold text-slate-700 italic leading-snug">
                  &quot;Tener pasatiempos, salir o compartir un momento agradable ayuda a soltar el estrés de cada día.&quot;
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-slate-100">
          <Link href={'/TAfrontamiento/page03'}>
            <button className="bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full flex items-center gap-2 transition cursor-pointer">
              ← Atrás
            </button>
          </Link>

          <Link href={'/TAfrontamiento/page05'}>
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
