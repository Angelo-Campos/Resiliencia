'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function TecnicasDeAfrontamientoPage01() {
  const [pasoActivo, setPasoActivo] = useState<number | null>(null);

  return (
    <div className="bg-[#f7f4ea] min-h-screen p-4 sm:p-6 flex flex-col justify-between items-center text-slate-800 font-sans select-none">
      

      <main className="w-full max-w-7xl bg-white rounded-[32px] p-6 sm:p-8 shadow-sm border border-slate-100 flex flex-col justify-between relative my-auto">
        
        <div className="flex items-center justify-between mb-6">
          <Link href={'/'}>
            <button className="w-9 h-9 bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] rounded-full flex items-center justify-center font-bold text-sm transition cursor-pointer">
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

        <div className="bg-[#faf8f3] rounded-2xl p-4 sm:p-5 border border-[#ede5d4] mb-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[#6b21a8] font-extrabold text-[11px] uppercase tracking-wider mb-1">
              <span>🛠️</span> TÉCNICAS PRÁCTICAS <span>★★★</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight mb-1">
              10. Técnicas de afrontamiento
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-3xl leading-relaxed">
              Aprende a responder con valentía, calma y sabiduría ante los problemas de cada día. ¡Tú tienes la llave de tus emociones!
            </p>
          </div>

          <div className="bg-amber-50/90 border border-amber-200 rounded-2xl p-3 flex items-center gap-3 max-w-sm shadow-2xs flex-shrink-0">
            <div className="w-10 h-10 rounded-full bg-amber-400 text-amber-950 flex items-center justify-center text-lg flex-shrink-0 shadow-2xs">
              🧠
            </div>
            <div>
              <span className="text-[9px] font-black text-amber-800 uppercase tracking-wider block">
                <span>⚡</span> CEREBRITO TE RECUERDA:
              </span>
              <p className="text-xs font-bold text-slate-700 italic leading-snug">
                &quot;¡Tú tienes el poder de elegir cómo actuar! Activa tus 4 superpoderes.&quot;
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          
          <div 
            onClick={() => setPasoActivo(1)}
            className={`bg-white rounded-3xl p-4 border transition cursor-pointer flex flex-col justify-between shadow-2xs ${
              pasoActivo === 1 ? 'border-purple-400 ring-2 ring-purple-300' : 'border-slate-200/80 hover:border-purple-200'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="bg-purple-100 text-purple-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                  Paso 1
                </span>
                <div className="w-7 h-7 rounded-full bg-purple-50 border border-purple-200 text-purple-700 flex items-center justify-center text-xs">
                  🔍
                </div>
              </div>

              <div className="w-full h-28 rounded-2xl bg-gradient-to-br from-emerald-100 via-teal-50 to-purple-100 border border-slate-100 mb-3 relative overflow-hidden flex items-center justify-center p-2">
                <span className="text-4xl">🔎</span>
                <span className="absolute bottom-2 left-2 bg-white/95 text-slate-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-2xs border border-slate-200/60">
                  Atención y Calma
                </span>
              </div>

              <h3 className="font-black text-base text-slate-800 leading-snug mb-1">
                1. La Lupa del Explorador
              </h3>
              <p className="text-[11px] font-extrabold text-purple-700 mb-2">
                Identificar el problema
              </p>
              <p className="text-xs text-slate-600 font-medium leading-relaxed mb-4">
                Observo qué pasa sin asustarme ni culpar a nadie. Ponerle nombre al problema es el primer paso para resolverlo.
              </p>
            </div>

            <Link href={'/TAfrontamiento/page02'} className="w-full">
              <button className="w-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-extrabold text-xs py-2.5 rounded-xl shadow-2xs transition flex items-center justify-center gap-1.5 cursor-pointer">
                <span>Explorar</span> <span>→</span>
              </button>
            </Link>
          </div>

          <div 
            onClick={() => setPasoActivo(2)}
            className={`bg-white rounded-3xl p-4 border transition cursor-pointer flex flex-col justify-between shadow-2xs ${
              pasoActivo === 2 ? 'border-emerald-400 ring-2 ring-emerald-300' : 'border-slate-200/80 hover:border-emerald-200'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                  Paso 2
                </span>
                <div className="w-7 h-7 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center text-xs">
                  🛡️
                </div>
              </div>

              <div className="w-full h-28 rounded-2xl bg-gradient-to-br from-emerald-100 via-lime-50 to-amber-100 border border-slate-100 mb-3 relative overflow-hidden flex items-center justify-center p-2">
                <span className="text-4xl">🌉</span>
                <span className="absolute bottom-2 left-2 bg-white/95 text-slate-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-2xs border border-slate-200/60">
                  Red de Cariño
                </span>
              </div>

              <h3 className="font-black text-base text-slate-800 leading-snug mb-1">
                2. El Puente de Confianza
              </h3>
              <p className="text-[11px] font-extrabold text-emerald-700 mb-2">
                Pedir apoyo seguro
              </p>
              <p className="text-xs text-slate-600 font-medium leading-relaxed mb-4">
                Cuando la ola es muy grande, busco a mamá, papá o mi profe. ¡Compartir la carga la hace liviana!
              </p>
            </div>

            <Link href={'/TAfrontamiento/page02'} className="w-full">
              <button className="w-full bg-[#15803d] hover:bg-[#166534] text-white font-extrabold text-xs py-2.5 rounded-xl shadow-2xs transition flex items-center justify-center gap-1.5 cursor-pointer">
                <span>Explorar</span> <span>→</span>
              </button>
            </Link>
          </div>

          <div 
            onClick={() => setPasoActivo(3)}
            className={`bg-white rounded-3xl p-4 border transition cursor-pointer flex flex-col justify-between shadow-2xs ${
              pasoActivo === 3 ? 'border-amber-400 ring-2 ring-amber-300' : 'border-slate-200/80 hover:border-amber-200'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                  Paso 3
                </span>
                <div className="w-7 h-7 rounded-full bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center text-xs">
                  ✏️
                </div>
              </div>

              <div className="w-full h-28 rounded-2xl bg-gradient-to-br from-amber-100 via-yellow-50 to-rose-100 border border-slate-100 mb-3 relative overflow-hidden flex items-center justify-center p-2">
                <span className="text-4xl">✨</span>
                <span className="absolute bottom-2 left-2 bg-white/95 text-slate-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-2xs border border-slate-200/60">
                  Mente Positiva
                </span>
              </div>

              <h3 className="font-black text-base text-slate-800 leading-snug mb-1">
                3. Palabras Mágicas
              </h3>
              <p className="text-[11px] font-extrabold text-amber-700 mb-2">
                Pensamientos fuertes
              </p>
              <p className="text-xs text-slate-600 font-medium leading-relaxed mb-4">
                Cambio el &quot;no puedo&quot; por &quot;¡puedo aprenderlo paso a pasito con paciencia y esfuerzo!&quot;.
              </p>
            </div>

            <Link href={'/TAfrontamiento/page02'} className="w-full">
              <button className="w-full bg-[#b45309] hover:bg-[#92400e] text-white font-extrabold text-xs py-2.5 rounded-xl shadow-2xs transition flex items-center justify-center gap-1.5 cursor-pointer">
                <span>Explorar</span> <span>→</span>
              </button>
            </Link>
          </div>

          <div 
            onClick={() => setPasoActivo(4)}
            className={`bg-white rounded-3xl p-4 border transition cursor-pointer flex flex-col justify-between shadow-2xs ${
              pasoActivo === 4 ? 'border-indigo-400 ring-2 ring-indigo-300' : 'border-slate-200/80 hover:border-indigo-200'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="bg-indigo-100 text-indigo-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                  Paso 4
                </span>
                <div className="w-7 h-7 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center text-xs">
                  🔋
                </div>
              </div>

              <div className="w-full h-28 rounded-2xl bg-gradient-to-br from-sky-100 via-emerald-50 to-indigo-100 border border-slate-100 mb-3 relative overflow-hidden flex items-center justify-center p-2">
                <span className="text-4xl">🌳</span>
                <span className="absolute bottom-2 left-2 bg-white/95 text-slate-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-2xs border border-slate-200/60">
                  Pausa Serena
                </span>
              </div>

              <h3 className="font-black text-base text-slate-800 leading-snug mb-1">
                4. Recarga de Energía
              </h3>
              <p className="text-[11px] font-extrabold text-indigo-700 mb-2">
                Tiempo de descanso
              </p>
              <p className="text-xs text-slate-600 font-medium leading-relaxed mb-4">
                Tomar aire, dibujar o descansar me devuelve la fuerza para intentarlo otra vez con una sonrisa nueva.
              </p>
            </div>

            <Link href={'/TAfrontamiento/page02'} className="w-full">
              <button className="w-full bg-[#6d28d9] hover:bg-[#5b21b6] text-white font-extrabold text-xs py-2.5 rounded-xl shadow-2xs transition flex items-center justify-center gap-1.5 cursor-pointer">
                <span>Explorar</span> <span>→</span>
              </button>
            </Link>
          </div>

        </div>

        <div className="bg-[#fdf2e9] border border-[#fbd5b5] rounded-2xl p-3.5 mb-6 flex items-center gap-3 shadow-2xs">
          <div className="w-9 h-9 rounded-full bg-amber-200 text-amber-900 flex items-center justify-center text-base flex-shrink-0">
            💡
          </div>
          <div>
            <span className="text-[9px] font-black text-[#b45309] uppercase tracking-wider block">
              MISIÓN DEL DÍA • +15 Estrellas de valentía
            </span>
            <p className="text-xs sm:text-sm font-black text-slate-800">
              ¿Qué poder necesitas hoy para superar un reto?
            </p>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-slate-100">
          <Link href={'/'}>
            <button className="bg-[#e4e7f5] hover:bg-[#d5daf0] text-[#3b4878] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full flex items-center gap-2 transition cursor-pointer">
              ← Atrás
            </button>
          </Link>

          <Link href={'/TAfrontamiento/page02'}>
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