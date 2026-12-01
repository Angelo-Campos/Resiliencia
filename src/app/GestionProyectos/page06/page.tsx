'use client';

import React from 'react';
import {
  Trophy,
  Check,
  Sparkles,
  PartyPopper,
  Hourglass,
  Star,
  Compass,
  Timer,
  CarFront,
  Calendar,
  CheckCircle2,
  Map,
  RotateCcw,
} from 'lucide-react';
import Link from 'next/link';

interface ConqueredPower {
  id: number;
  badgeText: string;
  badgeBg: string;
  badgeTextCol: string;
  iconBg: string;
  iconCol: string;
  Icon: React.ElementType;
  title: string;
  description: string;
}

const CONQUERED_POWERS: ConqueredPower[] = [
  {
    id: 1,
    badgeText: 'PODER 01',
    badgeBg: 'bg-[#FBF0D9]',
    badgeTextCol: 'text-[#8C6218]',
    iconBg: 'bg-[#F5C544]',
    iconCol: 'text-[#3A2804]',
    Icon: Compass,
    title: 'Primero lo Primero',
    description:
      'Uso mi brújula para hacer lo importante antes de jugar, dejando mi mente libre de preocupaciones.',
  },
  {
    id: 2,
    badgeText: 'PODER 02',
    badgeBg: 'bg-[#FBF0D9]',
    badgeTextCol: 'text-[#8C6218]',
    iconBg: 'bg-[#F5C544]',
    iconCol: 'text-[#3A2804]',
    Icon: Timer,
    title: 'Reloj de 10 Minutos',
    description:
      'Divido tareas grandes en pasitos de 10 minutos con música divertida para avanzar fácil y sin estrés.',
  },
  {
    id: 3,
    badgeText: 'PODER 03',
    badgeBg: 'bg-[#DCFCE7]',
    badgeTextCol: 'text-[#15803D]',
    iconBg: 'bg-[#4ADE80]',
    iconCol: 'text-[#073B1B]',
    Icon: CarFront,
    title: 'El Cofre del Recreo',
    description:
      'Sé cuándo hacer pausas felices para estirar el cuerpo, respirar aire fresco y recargar energía.',
  },
  {
    id: 4,
    badgeText: 'PODER 04',
    badgeBg: 'bg-[#ECE9FE]',
    badgeTextCol: 'text-[#4C2CE8]',
    iconBg: 'bg-[#5A32F5]',
    iconCol: 'text-white',
    Icon: Calendar,
    title: 'Mi Mochila Lista',
    description:
      'Dejo mis cosas preparadas antes de dormir para tener mañanas tranquilas, llenas de paz y risas.',
  },
];

export default function CelebracionFinalPage() {
  return (
    <div className="min-h-screen bg-[#FAF9FC] text-[#14132A] font-sans pb-14">
      <div className="max-w-[1060px] mx-auto px-5 sm:px-8 pt-6">
        <header className="bg-white rounded-full px-4 sm:px-6 py-3 shadow-[0_8px_28px_rgba(28,25,68,0.04)] border border-[#F1EFF8] flex flex-col sm:flex-row items-center justify-between gap-4 mb-7">
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <div className="w-8 h-8 rounded-full bg-[#F5B027] text-white flex items-center justify-center shrink-0">
              <Trophy className="w-4 h-4 stroke-[2.3]" />
            </div>
            <span className="text-[13.5px] font-extrabold text-[#1E1B4B]">
              Paso 06 de 06: Celebración Final
            </span>
          </div>

          <div className="w-full sm:w-auto flex-1 max-w-[360px]">
            <div className="flex items-center justify-between text-[11px] font-extrabold mb-1">
              <span className="text-[#D62848] flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#D62848]" />
                <span>100% Completado</span>
              </span>
              <span className="text-[#8E8CA8] font-bold">06 / 06</span>
            </div>
            <div className="w-full h-2 bg-[#EFEFFB] rounded-full overflow-hidden">
              <div className="w-full h-full bg-gradient-to-r from-[#D62848] via-[#E85D2A] to-[#F5B027] rounded-full" />
            </div>
          </div>

          <div className="bg-[#16794C] text-white text-[11px] font-extrabold tracking-[0.04em] uppercase px-4 py-2 rounded-full inline-flex items-center gap-1.5 self-end sm:self-auto shrink-0">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
            <span>¡TEMA COMPLETADO!</span>
          </div>
        </header>

        <main className="relative bg-white rounded-[32px] px-5 sm:px-10 py-8 sm:py-10 shadow-[0_16px_45px_rgba(28,25,68,0.05)] border border-[#F1EFF8] mb-9">
          <Sparkles className="absolute top-6 left-6 w-5 h-5 text-[#F5C544]" />
          <PartyPopper className="absolute top-6 right-6 w-6 h-6 text-[#6B48F5]" />
          <span className="absolute top-1/2 left-4 w-2 h-2 rounded-full bg-[#D65A6D]" />
          <span className="absolute top-[38%] right-6 w-2.5 h-2.5 rounded-full bg-[#F5C544]" />
          <Star className="absolute bottom-5 right-7 w-4 h-4 text-[#E2E0F0]" />

          <div className="flex justify-center mb-7">
            <div className="bg-[#FDF1D6] border border-[#F8E2B0] text-[#7A5008] text-[12px] font-bold px-5 py-2 rounded-full inline-flex items-center gap-2 shadow-2xs text-center">
              <span>🧠</span>
              <span>
                ¡Cerebrito celebra que ahora sabes cuidar y aprovechar cada
                minuto con alegría! ✨
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center mb-6">
            <div className="relative flex flex-col items-center">
              <div className="flex items-center gap-1.5 -mb-1.5 z-0">
                <div className="w-4 h-5 bg-[#C81E1E] rounded-t-xs" />
                <div className="w-4 h-5 bg-[#F5C544] rounded-t-xs" />
              </div>

              <div className="relative w-32 h-32 rounded-full bg-white border-[5px] border-[#F5C544] shadow-[0_10px_28px_rgba(245,197,68,0.3)] flex flex-col items-center justify-center z-10">
                <div className="w-14 h-14 rounded-full bg-[#FDF1D6] flex items-center justify-center text-[#8C6218] mb-1.5">
                  <Hourglass className="w-7 h-7 stroke-[2.2]" />
                </div>

                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5C544]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D62848]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5A32F5]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                </div>
              </div>

              <div className="-mt-3 z-20 flex flex-col items-center gap-1">
                <span className="bg-[#B91C1C] text-white text-[10px] font-extrabold tracking-[0.07em] uppercase px-4 py-1 rounded-full shadow-xs">
                  ★ TEMA 12 • OFICIAL ★
                </span>
                <span className="bg-white border border-[#EFEFFB] text-[#16794C] text-[10px] font-extrabold tracking-[0.05em] uppercase px-3.5 py-0.5 rounded-full shadow-xs inline-flex items-center gap-1">
                  <Check className="w-3 h-3 stroke-[3]" />
                  <span>GUARDIÁN DEL TIEMPO</span>
                </span>
              </div>
            </div>
          </div>

          <div className="text-center max-w-[540px] mx-auto mb-10">
            <div className="flex items-center justify-center gap-4 sm:gap-6 mb-2.5">
              <Star className="w-7 h-7 fill-[#F5C544] text-[#EAB308] shrink-0" />
              <h1 className="text-[30px] sm:text-[38px] font-extrabold text-[#784906] leading-[1.15] tracking-tight">
                ¡Felicitaciones, gran explorador!
              </h1>
              <Star className="w-7 h-7 fill-[#F5C544] text-[#EAB308] shrink-0" />
            </div>

            <p className="text-[15px] sm:text-[16px] font-extrabold text-[#5A32F5] mb-3.5">
              Has desbloqueado la Medalla: &ldquo;Guardián del Tiempo&rdquo;
            </p>

            <p className="text-[13px] sm:text-[13.5px] text-[#4E4D65] leading-relaxed">
              ¡Tu tiempo es un tesoro mágico! Ahora sabes poner primero lo
              importante con tu brújula, vencer tareas gigantes en bloquecitos
              de 10 minutos, recargar tu energía en el cofre del recreo y
              preparar tu mochila la noche anterior para despertar con una gran
              sonrisa.
            </p>
          </div>

          <section>
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="text-[16px] font-extrabold text-[#14132A]">
                Superpoderes Conquistados
              </h2>

              <span className="bg-[#DCFCE7] text-[#15803D] text-[11px] font-extrabold px-3 py-1 rounded-full">
                4 de 4 Activos
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CONQUERED_POWERS.map((power) => (
                <article
                  key={power.id}
                  className="bg-[#F4F3FB] rounded-[22px] p-4 flex flex-col justify-between border border-[#ECEAF8]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <div
                        className={`w-9 h-9 rounded-full ${power.iconBg} ${power.iconCol} flex items-center justify-center shadow-2xs`}
                      >
                        <power.Icon className="w-4 h-4 stroke-[2.2]" />
                      </div>

                      <span
                        className={`${power.badgeBg} ${power.badgeTextCol} text-[9.5px] font-extrabold tracking-[0.06em] uppercase px-2.5 py-0.5 rounded-full`}
                      >
                        {power.badgeText}
                      </span>
                    </div>

                    <h3 className="text-[14px] font-extrabold text-[#14132A] mb-1.5">
                      {power.title}
                    </h3>

                    <p className="text-[11.5px] text-[#53526B] leading-relaxed mb-4">
                      {power.description}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#16794C]">
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.4]" />
                    <span>Habilidad Conquistada</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>

        <footer className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/temas">
            <button
              type="button"
              className="bg-[#FDB31C] hover:bg-[#F5A80C] text-[#291C02] text-[14.5px] font-extrabold px-7 py-3.5 rounded-full shadow-[0_4px_0_#B87A05] active:translate-y-[2px] active:shadow-none transition-all inline-flex items-center gap-2.5 cursor-pointer"
            >
              <span>🗺️ ¡Volver al Mapa de Temas!</span>
            </button>
          </Link>

          <Link href="/GestionProyectos/page01">
            <button
              type="button"
              className="bg-[#EAE9FA] hover:bg-[#DFDDF7] transition-colors text-[#1E1B4B] text-[13.5px] font-extrabold px-6 py-3.5 rounded-full inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 stroke-[2.3]" />
              <span>Repasar Tema 12</span>
            </button>
          </Link>
        </footer>
      </div>
    </div>
  );
}