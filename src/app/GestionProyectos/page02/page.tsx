'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Star,
  Smile,
  Compass,
  CheckCircle2,
  Sun,
  Lightbulb,
  Bot,
  Sparkles,
  Pencil,
  Flag,
  PawPrint,
  Check,
  Award,
  Brain,
} from 'lucide-react';
import Link from 'next/link';

interface PriorityOption {
  id: number;
  title: string;
  subtitle: string;
  iconBg: string;
  iconColor: string;
  Icon: React.ElementType;
}

interface DecisionOption {
  id: 'A' | 'B' | 'C';
  label: string;
  badgeText: string;
  badgeBg: string;
  badgeTextCol: string;
  description: string;
  isCorrect: boolean;
}

const PRIORITY_CARDS: PriorityOption[] = [
  {
    id: 1,
    title: '1. Guardar juguetes',
    subtitle: 'Tu cuarto despejado',
    iconBg: 'bg-[#E2DFFC]',
    iconColor: 'text-[#5A32F5]',
    Icon: Bot,
  },
  {
    id: 2,
    title: '2. Lavarse las manos y cenar',
    subtitle: '¡Energía pura!',
    iconBg: 'bg-[#4ADE80]',
    iconColor: 'text-[#083B1C]',
    Icon: Sparkles,
  },
  {
    id: 3,
    title: '3. Terminar dibujo escolar',
    subtitle: 'Creatividad lista',
    iconBg: 'bg-[#FDE68A]',
    iconColor: 'text-[#925E08]',
    Icon: Pencil,
  },
];

const DECISION_OPTIONS: DecisionOption[] = [
  {
    id: 'A',
    label: 'Opción A:',
    badgeText: 'Trampa del cansancio',
    badgeBg: 'bg-[#FDE8E8]',
    badgeTextCol: 'text-[#C81E1E]',
    description:
      'Ponerse a jugar de inmediato y dejar la tarea para la noche con sueño.',
    isCorrect: false,
  },
  {
    id: 'B',
    label: 'Opción B (¡Superpoder de la Brújula!):',
    badgeText: '¡Elección Sabia!',
    badgeBg: 'bg-[#0E6B38]',
    badgeTextCol: 'text-white',
    description:
      'Hacer primero el dibujo con música divertida durante 15 minutos, ¡así juegas después con una sonrisa gigante y sin que nadie te apure!',
    isCorrect: true,
  },
  {
    id: 'C',
    label: 'Opción C:',
    badgeText: 'Enojo pasajero',
    badgeBg: 'bg-[#ECE9FE]',
    badgeTextCol: 'text-[#4C2CE8]',
    description: 'Enojarse y no querer hacer ni la tarea ni recoger.',
    isCorrect: false,
  },
];

export default function PrimeroLoPrimeroPage() {
  const [selectedPriority, setSelectedPriority] = useState<number>(2);
  const [compassActivated, setCompassActivated] = useState<boolean>(false);
  const [selectedDecision, setSelectedDecision] = useState<'A' | 'B' | 'C'>('B');

  return (
    <div className="min-h-screen bg-[#FAF9FC] text-[#14132A] font-sans pb-12">
      <div className="max-w-[1060px] mx-auto px-5 sm:px-8 pt-6">
        <header className="flex items-center justify-between mb-6">
          <Link href="/GestionProyectos/page01">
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
              02 <span className="text-[#8E8CA8] font-medium">/ 06</span>
            </span>
            <div className="w-24 h-2 bg-[#DEDCF5] rounded-full overflow-hidden">
              <div className="w-[38%] h-full bg-[#D62848] rounded-full" />
            </div>
          </div>
        </header>

        <nav className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-7">
          <div className="bg-white border-b-[3px] border-[#5E3BEE] rounded-xl px-3.5 py-2.5 shadow-[0_6px_20px_rgba(30,27,75,0.05)] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-5 h-5 rounded-full bg-[#5E3BEE] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">
                1
              </span>
              <span className="text-[12px] font-extrabold text-[#14132A] truncate">
                Primero lo Primero
              </span>
            </div>
            <span className="bg-[#4ADE80] text-[#073B1B] text-[10px] font-extrabold px-2 py-0.5 rounded-full inline-flex items-center gap-0.5 shrink-0">
              <Check className="w-2.5 h-2.5 stroke-[3]" />
              <span>¡Aquí!</span>
            </span>
          </div>

          <div className="bg-[#F2F1FA] rounded-xl px-3.5 py-2.5 flex items-center gap-2 opacity-75">
            <span className="w-5 h-5 rounded-full bg-[#D6D4EC] text-[#5A5970] text-[11px] font-extrabold flex items-center justify-center shrink-0">
              2
            </span>
            <span className="text-[12px] font-bold text-[#5A5970] truncate">
              El Reloj de 10 Minutos
            </span>
          </div>

          <div className="bg-[#F2F1FA] rounded-xl px-3.5 py-2.5 flex items-center gap-2 opacity-75">
            <span className="w-5 h-5 rounded-full bg-[#D6D4EC] text-[#5A5970] text-[11px] font-extrabold flex items-center justify-center shrink-0">
              3
            </span>
            <span className="text-[12px] font-bold text-[#5A5970] truncate">
              El Cofre del Recreo
            </span>
          </div>

          <div className="bg-[#F2F1FA] rounded-xl px-3.5 py-2.5 flex items-center gap-2 opacity-75">
            <span className="w-5 h-5 rounded-full bg-[#D6D4EC] text-[#5A5970] text-[11px] font-extrabold flex items-center justify-center shrink-0">
              4
            </span>
            <span className="text-[12px] font-bold text-[#5A5970] truncate">
              Mi Mochila Lista
            </span>
          </div>
        </nav>

        <section className="relative overflow-hidden bg-white rounded-[26px] p-6 sm:px-8 sm:py-6 shadow-[0_12px_36px_rgba(28,25,68,0.04)] border border-[#F1EFF8] mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div
            className="pointer-events-none absolute -bottom-10 -right-10 w-44 h-44 rounded-full opacity-50"
            style={{
              background:
                'radial-gradient(circle, rgba(253,224,145,0.7) 0%, rgba(255,255,255,0) 70%)',
            }}
          />

          <div className="max-w-[660px] relative z-10">
            <h1 className="text-[22px] sm:text-[26px] font-extrabold text-[#14132A] tracking-tight flex flex-wrap items-center gap-2 mb-2">
              <span>12. Gestión del tiempo — 1. Primero lo Primero</span>
              <Star className="w-5 h-5 fill-[#F5B82E] text-[#F5B82E] shrink-0" />
            </h1>
            <p className="text-[14px] text-[#4E4D65] leading-relaxed">
              Cuando hacemos primero las responsabilidades importantes (recoger
              los juguetes, hacer los deberes), ¡nuestra mente queda libre y
              tranquila para jugar al máximo sin preocupaciones!
            </p>
          </div>

          <div className="relative z-10 shrink-0 self-start md:self-center bg-[#F1F0FA] border border-[#E5E3F5] rounded-2xl px-4 py-2.5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#E1DFFA] text-[#5A32F5] flex items-center justify-center">
              <Smile className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div>
              <span className="block text-[10px] font-semibold text-[#6A6882]">
                Tiempo estimado
              </span>
              <span className="text-[12.5px] font-extrabold text-[#14132A]">
                4 a 6 minutos
              </span>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 mb-10 items-start">
          <div className="lg:col-span-7 bg-white rounded-[28px] p-5 sm:p-7 shadow-[0_14px_40px_rgba(28,25,68,0.04)] border border-[#F1EFF8]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E6B83A] text-[#3A2804] flex items-center justify-center shrink-0">
                  <Compass className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <h2 className="text-[16px] font-extrabold text-[#14132A] leading-tight">
                    La Brújula de Oro del Explorador
                  </h2>
                  <p className="text-[11.5px] font-medium text-[#6A6882]">
                    Tu herramienta mágica para ordenar tus tardes
                  </p>
                </div>
              </div>

              <span className="bg-[#5EE58D] text-[#073B1B] text-[11px] font-extrabold px-3 py-1 rounded-full inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.4]" />
                <span>Actividad Guiada</span>
              </span>
            </div>

            <div className="relative h-48 sm:h-56 rounded-2xl overflow-hidden bg-gradient-to-br from-[#F3E5D0] to-[#DFC8A8] mb-5 border border-black/5">
              <img
                src="https://placehold.co/800x400/F3E5D0/7C5422?text=Brujula+de+Oro+del+Explorador"
                alt="La Brújula de Oro del Explorador"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/30 to-transparent px-4 py-3 flex items-center gap-2 text-white">
                <Sun className="w-4 h-4 text-[#FDE047] shrink-0" />
                <span className="text-[12px] font-bold">
                  ¡La brújula siempre apunta a la calma interior!
                </span>
              </div>
            </div>

            <div className="bg-[#F4F3FB] rounded-2xl p-4 mb-5">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-[0.06em] uppercase text-[#1E1B4B] mb-3">
                <Lightbulb className="w-3.5 h-3.5 text-[#D99B26]" />
                <span>LA REGLA DE ORO DE CEREBRITO</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-white rounded-xl p-3 flex items-center gap-3 shadow-2xs">
                  <span className="w-7 h-7 rounded-full bg-[#34D374] text-[#073B1B] text-[11px] font-extrabold flex items-center justify-center shrink-0">
                    1º
                  </span>
                  <div>
                    <span className="block text-[12.5px] font-extrabold text-[#14132A]">
                      Lo Importante
                    </span>
                    <span className="block text-[11px] font-bold text-[#16A34A]">
                      ¡Semilla de tranquilidad!
                    </span>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-3 flex items-center gap-3 shadow-2xs">
                  <span className="w-7 h-7 rounded-full bg-[#F5C544] text-[#3A2804] text-[11px] font-extrabold flex items-center justify-center shrink-0">
                    2º
                  </span>
                  <div>
                    <span className="block text-[12.5px] font-extrabold text-[#14132A]">
                      Lo Divertido
                    </span>
                    <span className="block text-[11px] font-bold text-[#B57B14]">
                      ¡Cosecha de juego libre!
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[12.5px] font-extrabold text-[#14132A]">
                  Toca lo que harías primero hoy:
                </span>
                <span className="text-[11px] font-bold text-[#5E3BEE]">
                  Selecciona una tarjeta
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PRIORITY_CARDS.map((card) => {
                  const isSelected = selectedPriority === card.id;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => {
                        setSelectedPriority(card.id);
                        setCompassActivated(false);
                      }}
                      className={`rounded-2xl p-3.5 text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
                        isSelected
                          ? 'bg-white border-2 border-[#5E3BEE] shadow-[0_8px_20px_rgba(94,59,238,0.12)]'
                          : 'bg-[#F4F3FA] border-2 border-transparent hover:bg-[#ECEAF7]'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-full ${card.iconBg} ${card.iconColor} flex items-center justify-center mb-2.5`}
                      >
                        <card.Icon className="w-4 h-4 stroke-[2.2]" />
                      </div>
                      <span className="text-[12px] font-extrabold text-[#14132A] leading-snug mb-1">
                        {card.title}
                      </span>
                      <span
                        className={`text-[10.5px] font-bold ${
                          isSelected ? 'text-[#16A34A]' : 'text-[#6A6882]'
                        }`}
                      >
                        {card.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCompassActivated(true)}
              className="w-full bg-[#F5C544] hover:bg-[#EEBA32] text-[#291C02] text-[14px] font-extrabold py-3.5 px-6 rounded-full shadow-[0_4px_0_#B88914] active:translate-y-[2px] active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Compass className="w-4 h-4 stroke-[2.4]" />
              <span>
                {compassActivated
                  ? '¡Brújula Activada! ¡Excelente elección!'
                  : '¡Activar Mi Brújula de Prioridades!'}
              </span>
            </button>
          </div>

          <div className="lg:col-span-5 bg-white rounded-[28px] p-5 sm:p-7 shadow-[0_14px_40px_rgba(28,25,68,0.04)] border border-[#F1EFF8]">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-11 rounded-xl bg-[#5A32F5] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Flag className="w-4 h-4 stroke-[2.3]" />
                </div>
                <div>
                  <span className="block text-[10px] font-extrabold tracking-[0.08em] uppercase text-[#5E3BEE] mb-0.5">
                    MISIÓN DE DECISIÓN
                  </span>
                  <h2 className="text-[18px] font-extrabold text-[#14132A] leading-tight">
                    El Dilema de la Tarde Soleada
                  </h2>
                </div>
              </div>

              <span className="bg-[#F5C544] text-[#3A2804] text-[11px] font-extrabold px-3 py-1 rounded-full shrink-0 shadow-[0_2px_0_#C9971A]">
                +25 Resili-Puntos
              </span>
            </div>

            <div className="bg-[#F3F2FA] rounded-2xl p-4 mb-4 flex items-start gap-3">
              <PawPrint className="w-5 h-5 text-[#5E3BEE] shrink-0 mt-0.5" />
              <p className="text-[12.5px] font-medium text-[#2A2845] leading-relaxed">
                Llegas a casa emocionado y quieres jugar con tus{' '}
                <span className="font-extrabold text-[#5E3BEE]">
                  dinosaurios nuevos
                </span>
                , pero tienes que ordenar tu mochila y hacer un dibujo para la
                escuela. <em className="font-semibold">¿Qué hace tu brújula?</em>
              </p>
            </div>

            <div className="space-y-3 mb-5">
              {DECISION_OPTIONS.map((opt) => {
                const isSelected = selectedDecision === opt.id;
                const isWiseSelected = isSelected && opt.isCorrect;

                return (
                  <div
                    key={opt.id}
                    onClick={() => setSelectedDecision(opt.id)}
                    className={`rounded-2xl p-3.5 transition-all cursor-pointer border-2 ${
                      isWiseSelected
                        ? 'bg-[#DCFCE7] border-[#22C55E] shadow-[0_4px_0_#16A34A]'
                        : isSelected
                          ? 'bg-[#F4F3FB] border-[#5E3BEE]'
                          : 'bg-[#F4F3FA] border-transparent hover:bg-[#ECEAF7]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        {isWiseSelected && (
                          <span className="w-5 h-5 rounded-full bg-[#0E6B38] text-white flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                        )}
                        <span
                          className={`text-[12.5px] font-extrabold ${
                            isWiseSelected
                              ? 'text-[#083B1C]'
                              : 'text-[#14132A]'
                          }`}
                        >
                          {opt.label}
                        </span>
                      </div>

                      <span
                        className={`${opt.badgeBg} ${opt.badgeTextCol} text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shrink-0`}
                      >
                        {opt.badgeText}
                      </span>
                    </div>

                    <p
                      className={`text-[12px] leading-relaxed ${
                        isWiseSelected
                          ? 'text-[#0A4723] font-semibold'
                          : 'text-[#4E4D65]'
                      }`}
                    >
                      {opt.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="bg-gradient-to-r from-[#F9D976] to-[#F3B938] rounded-2xl p-3.5 mb-3.5 shadow-[0_3px_0_#C28B17] flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-white text-[#925E08] flex items-center justify-center shrink-0 shadow-2xs">
                <Award className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <span className="block text-[12px] font-extrabold text-[#3A2804]">
                  🏆 Medalla Obtenida
                </span>
                <span className="block text-[11.5px] font-bold text-[#4D3606] leading-snug">
                  Guardián de la Brújula (+25 Resili-Puntos para tu cofre)
                </span>
              </div>
            </div>

            <div className="bg-[#F1EFFC] rounded-2xl p-3.5 flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-[#5A32F5] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Brain className="w-4 h-4 stroke-[2.2]" />
              </div>
              <div>
                <span className="block text-[11.5px] font-extrabold text-[#1E1B4B] mb-0.5">
                  Cerebrito te dice al oído:
                </span>
                <p className="text-[11px] italic font-bold text-[#4C2CE8] leading-relaxed">
                  &ldquo;Hacer lo importante primero convierte el juego en
                  diversión 100% pura y sin culpa. ¡Tu mente descansa
                  feliz!&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="flex items-center justify-between">
          <Link href="/GestionProyectos/page01">
            <button
              type="button"
              className="bg-[#EAE9FA] hover:bg-[#DFDDF7] transition-colors text-[#1E1B4B] text-[14px] font-bold px-6 py-3 rounded-full inline-flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.2]" />
              <span>Atrás</span>
            </button>
          </Link>

          <Link href="/GestionProyectos/page03">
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