'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Zap,
  Gift,
  Compass,
  Sparkles,
  Footprints,
  Palette,
  Wind,
  Apple,
  HelpCircle,
  Check,
  Award,
  Brain,
} from 'lucide-react';
import Link from 'next/link';

interface PauseKeyItem {
  id: number;
  title: string;
  description: string;
  badgeBg: string;
  badgeTextCol: string;
  Icon: React.ElementType;
}

interface ChallengeOption {
  id: 'A' | 'B' | 'C';
  title?: string;
  description: string;
  isCorrect: boolean;
}

const PAUSE_KEYS: PauseKeyItem[] = [
  {
    id: 1,
    title: '1. Mover el cuerpo',
    description:
      'Saltar la cuerda, sacudir los brazos o bailar una canción saltarina.',
    badgeBg: 'bg-[#6EE798]',
    badgeTextCol: 'text-[#073B1B]',
    Icon: Footprints,
  },
  {
    id: 2,
    title: '2. Arte y fantasía',
    description:
      'Colorear libremente, garabatear una nave espacial o inventar rimas.',
    badgeBg: 'bg-[#E3DFFA]',
    badgeTextCol: 'text-[#5A32F5]',
    Icon: Palette,
  },
  {
    id: 3,
    title: '3. Aire fresco',
    description:
      'Mirar la forma de las nubes en la ventana o regar una planta verde.',
    badgeBg: 'bg-[#FDE68A]',
    badgeTextCol: 'text-[#925E08]',
    Icon: Wind,
  },
  {
    id: 4,
    title: '4. Merienda power',
    description:
      'Trozo de manzana fresca y un buen vaso de agua para hidratar el cerebro.',
    badgeBg: 'bg-[#FCD5CE]',
    badgeTextCol: 'text-[#B91C1C]',
    Icon: Apple,
  },
];

const CHALLENGE_OPTIONS: ChallengeOption[] = [
  {
    id: 'A',
    description:
      'Seguir forzándote aunque te equivoques y te enojes con el pegamento.',
    isCorrect: false,
  },
  {
    id: 'B',
    title: '¡Opción B (Sabiduría del Cofre del Recreo!)',
    description:
      'Hacer una pausa de 5 minutos, estirar los brazos como avión al cielo, tomar un vaso de agua y volver renovado.',
    isCorrect: true,
  },
  {
    id: 'C',
    description: 'Dejarlo todo tirado y no terminarlo nunca más.',
    isCorrect: false,
  },
];

export default function CofreDelRecreoPage() {
  const [chestOpened, setChestOpened] = useState<boolean>(false);
  const [selectedKey, setSelectedKey] = useState<number | null>(null);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C'>('B');

  return (
    <div className="min-h-screen bg-[#FAF9FC] text-[#14132A] font-sans pb-12">
      <div className="max-w-[1060px] mx-auto px-5 sm:px-8 pt-6">
        <header className="flex items-center justify-between mb-7">
          <Link href="/GestionProyectos/page03">
            <button
              type="button"
              aria-label="Volver"
              className="w-11 h-11 rounded-full bg-[#ECEBFA] hover:bg-[#E1DFF8] transition-colors flex items-center justify-center text-[#1E1B4B] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.2]" />
            </button>
          </Link>

          <div className="flex items-center gap-3.5 bg-[#EFEFFB] px-4 py-2 rounded-full">
            <span className="text-[13px] font-bold tracking-wide text-[#1E1B4B]">
              04 <span className="text-[#8E8CA8] font-medium">/ 06</span>
            </span>
            <div className="w-24 h-2 bg-[#DEDCF5] rounded-full overflow-hidden">
              <div className="w-[68%] h-full bg-[#D62848] rounded-full" />
            </div>
          </div>
        </header>

        <section className="mb-8">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="bg-[#F5C544] text-[#3A2804] text-[10.5px] font-extrabold tracking-[0.04em] uppercase px-3 py-1 rounded-full inline-flex items-center gap-1.5 shadow-2xs">
              <MapPin className="w-3 h-3 stroke-[2.4]" />
              <span>PASO 3 DE 4 · DESCANSO ACTIVO Y JUEGO</span>
            </span>

            <span className="bg-[#ECE9FE] text-[#4C2CE8] text-[11px] font-bold px-3 py-1 rounded-full inline-flex items-center gap-1">
              <Zap className="w-3 h-3 text-[#5A32F5] fill-[#5A32F5]" />
              <span>Superpoder: Recargar la Alegría</span>
            </span>
          </div>

          <h1 className="text-[28px] sm:text-[36px] font-extrabold text-[#14132A] tracking-tight leading-tight mb-2">
            12. Gestión del tiempo — 3. El Cofre del Recreo
          </h1>

          <p className="text-[14px] sm:text-[14.5px] text-[#4E4D65] leading-relaxed max-w-[680px]">
            El juego, correr al aire libre y pintar no son pérdidas de tiempo:
            ¡son el combustible mágico que enciende tu mente creativa y te da
            energía!
          </p>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 mb-10 items-start">
          <div className="lg:col-span-7 relative overflow-hidden bg-white rounded-[28px] p-5 sm:p-7 shadow-[0_14px_40px_rgba(28,25,68,0.04)] border border-[#F1EFF8]">
            <div
              className="pointer-events-none -top-12 -right-12 absolute w-64 h-64 rounded-full opacity-55"
              style={{
                background:
                  'radial-gradient(circle, rgba(253,224,145,0.8) 0%, rgba(255,255,255,0) 72%)',
              }}
            />

            <div className="relative z-10 mb-4">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-8 h-8 rounded-lg bg-[#F5C544] text-[#3A2804] flex items-center justify-center shrink-0 shadow-2xs">
                  <Gift className="w-4 h-4 stroke-[2.3]" />
                </div>
                <h2 className="text-[18px] sm:text-[20px] font-extrabold text-[#14132A] leading-tight">
                  El Cofre Mágico de las Pausas Felices
                </h2>
              </div>

              <span className="bg-[#ECE9FE] text-[#5A32F5] text-[10px] font-extrabold tracking-[0.07em] uppercase px-2.5 py-0.5 rounded-md inline-block">
                GUÍA DE PAUSAS
              </span>
            </div>

            <div className="relative z-10 h-48 sm:h-56 rounded-2xl overflow-hidden bg-gradient-to-br from-[#DDF3E4] to-[#B7E4C7] mb-5 border border-black/5">
              <img
                src="https://placehold.co/800x400/DDF3E4/1E5631?text=Cofre+Magico+de+las+Pausas+Felices"
                alt="El Cofre Mágico de las Pausas Felices"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent px-4 py-3 flex items-center justify-between text-white">
                <span className="text-[13px] font-extrabold flex items-center gap-1.5">
                  <span>¡Descubre la magia de pausar con alegría!</span>
                  <Sparkles className="w-3.5 h-3.5 text-[#FDE047]" />
                </span>
              </div>
            </div>

            <p className="relative z-10 text-[12px] text-[#4E4D65] leading-relaxed mb-4">
              Tu mente funciona igual que un explorador intrépido: tras una gran
              caminata de concentración, necesita recargar agua, aire y risas
              con estas 4 llaves secretas:
            </p>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
              {PAUSE_KEYS.map((item) => {
                const isSelected = selectedKey === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedKey(item.id)}
                    className={`text-left rounded-2xl p-3.5 transition-all cursor-pointer flex items-start gap-3 border-2 ${
                      isSelected
                        ? 'bg-white border-[#5E3BEE] shadow-[0_6px_18px_rgba(94,59,238,0.1)]'
                        : 'bg-[#F4F3FB] border-transparent hover:bg-[#ECEAF8]'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full ${item.badgeBg} ${item.badgeTextCol} flex items-center justify-center shrink-0 mt-0.5`}
                    >
                      <item.Icon className="w-4 h-4 stroke-[2.2]" />
                    </div>

                    <div>
                      <h3 className="text-[12.5px] font-extrabold text-[#14132A] leading-snug mb-1">
                        {item.title}
                      </h3>
                      <p className="text-[11px] text-[#5A5970] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setChestOpened((prev) => !prev)}
              className="relative z-10 w-full bg-[#F5C544] hover:bg-[#EEBA32] text-[#291C02] text-[14px] font-extrabold py-3.5 px-6 rounded-full shadow-[0_4px_0_#B88914] active:translate-y-[2px] active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Gift className="w-4 h-4 stroke-[2.4]" />
              <span>
                {chestOpened
                  ? '¡Cofre Abierto! ¡Disfruta tu pausa creativa! 🎉'
                  : '¡Abrir Mi Cofre del Recreo! 🎉'}
              </span>
            </button>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="bg-white rounded-[28px] p-5 sm:p-7 shadow-[0_14px_40px_rgba(28,25,68,0.04)] border border-[#F1EFF8]">
              <div className="flex items-center gap-2 mb-2">
                <Compass className="w-4 h-4 text-[#5A32F5] stroke-[2.4]" />
                <h2 className="text-[16px] font-extrabold tracking-[0.02em] uppercase text-[#14132A]">
                  RETO DEL EXPLORADOR
                </h2>
              </div>

              <span className="bg-[#ECE9FE] text-[#5A32F5] text-[10px] font-extrabold tracking-[0.07em] uppercase px-2.5 py-0.5 rounded-md inline-block mb-4">
                SABER CUÁNDO PONER PAUSA
              </span>

              <div className="bg-[#F4F3FB] rounded-2xl p-4 mb-3.5 flex items-start gap-3">
                <HelpCircle className="w-4 h-4 text-[#5A32F5] shrink-0 mt-0.5" />
                <p className="text-[12px] text-[#2A2845] leading-relaxed">
                  <strong className="font-extrabold text-[#14132A]">
                    Situación:
                  </strong>{' '}
                  Llevas 30 minutos concentrado haciendo una maqueta escolar y
                  tus ojos se sienten cansados y tu cabeza pesada. ¿Qué haces?
                </p>
              </div>

              <div className="space-y-3 mb-4">
                {CHALLENGE_OPTIONS.map((opt) => {
                  const isSelected = selectedOption === opt.id;
                  const isCorrectSelected = isSelected && opt.isCorrect;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedOption(opt.id)}
                      className={`w-full text-left rounded-2xl p-3.5 transition-all cursor-pointer flex items-start gap-3 ${
                        isCorrectSelected
                          ? 'bg-[#DCFCE7] border border-[#6EE798]'
                          : isSelected
                            ? 'bg-[#EAE8FA] border border-[#5E3BEE]'
                            : 'bg-[#F4F3FB] border border-transparent hover:bg-[#ECEAF8]'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${
                          isCorrectSelected
                            ? 'bg-[#16A34A] text-white'
                            : 'bg-[#E2E0F4] text-[#4E4D65]'
                        }`}
                      >
                        {isCorrectSelected ? (
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        ) : (
                          opt.id
                        )}
                      </span>

                      <div>
                        {opt.title && (
                          <span
                            className={`block text-[12px] font-extrabold mb-0.5 ${
                              isCorrectSelected
                                ? 'text-[#073B1B]'
                                : 'text-[#14132A]'
                            }`}
                          >
                            {opt.title}
                          </span>
                        )}
                        <p
                          className={`text-[11.5px] leading-relaxed ${
                            isCorrectSelected
                              ? 'text-[#084520] font-medium'
                              : 'text-[#4E4D65]'
                          }`}
                        >
                          {opt.description}
                        </p>
                        {isCorrectSelected && (
                          <span className="mt-1.5 inline-flex items-center gap-1 text-[10.5px] font-extrabold text-[#16A34A]">
                            <Check className="w-3 h-3 stroke-[2.8]" />
                            <span>¡Respuesta Resiliente Correcta!</span>
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#FDF3DC] border border-[#F8E5B8] rounded-2xl p-3.5 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#F5C544] text-[#3A2804] flex items-center justify-center shrink-0 shadow-2xs">
                  <Award className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <span className="block text-[9.5px] font-extrabold tracking-[0.07em] uppercase text-[#925E08] mb-0.5">
                    RECOMPENSA DESBLOQUEADA
                  </span>
                  <span className="block text-[12.5px] font-extrabold text-[#14132A] leading-tight">
                    Guardián del Recreo Creativo
                  </span>
                  <span className="block text-[11px] font-bold text-[#B57B14]">
                    (+25 Resili-Puntos)
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-[#ECE9FE] rounded-[22px] p-4 shadow-[0_10px_28px_rgba(28,25,68,0.03)] border border-[#E2DFFA] flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-full bg-[#5A32F5] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Brain className="w-4 h-4 stroke-[2.2]" />
              </div>
              <div>
                <span className="block text-[12px] font-extrabold text-[#14132A] mb-0.5">
                  Consejo de Cerebrito:
                </span>
                <p className="text-[11.5px] italic font-medium text-[#4E4D65] leading-relaxed">
                  &ldquo;Descansar a tiempo no es frenar: ¡es cargar turbo para
                  llegar más lejos!&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="flex items-center justify-between">
          <Link href="/GestionProyectos/page03">
            <button
              type="button"
              className="bg-[#EAE9FA] hover:bg-[#DFDDF7] transition-colors text-[#1E1B4B] text-[14px] font-bold px-6 py-3 rounded-full inline-flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.2]" />
              <span>Atrás</span>
            </button>
          </Link>

          <Link href="/GestionProyectos/page05">
            <button
              type="button"
              className="bg-[#FDB31C] hover:bg-[#F5A80C] text-[#291C02] text-[15px] font-extrabold px-8 py-3.5 rounded-full shadow-[0_4px_0_#B87A05] active:translate-y-[2px] active:shadow-none transition-all inline-flex items-center gap-2.5 cursor-pointer"
            >
              <span>Continuar</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </Link>
        </footer>
      </div>
    </div>
  );
}