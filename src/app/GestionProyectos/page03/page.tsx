'use client';

import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Timer,
  Hourglass,
  Music,
  Zap,
  PartyPopper,
  Gamepad2,
  HelpCircle,
  Check,
  Award,
  Brain,
  Pause,
} from 'lucide-react';
import Link from 'next/link';

interface BlockStep {
  id: number;
  badgeBg: string;
  badgeText: string;
  CornerIcon: React.ElementType;
  cornerColor: string;
  title: string;
  description: string;
}

interface MissionOption {
  id: 'A' | 'B' | 'C';
  title?: string;
  text: string;
  isCorrect: boolean;
}

const BLOCK_STEPS: BlockStep[] = [
  {
    id: 1,
    badgeBg: 'bg-[#F5C544]',
    badgeText: 'text-[#3A2804]',
    CornerIcon: Music,
    cornerColor: 'text-[#4E4D65]',
    title: 'Poner el temporizador divertido con canción',
    description: 'Elige tu melodía preferida para comenzar.',
  },
  {
    id: 2,
    badgeBg: 'bg-[#5A32F5]',
    badgeText: 'text-white',
    CornerIcon: Zap,
    cornerColor: 'text-[#5A32F5]',
    title: 'Concentrarse como un rayo láser solo por 10 min',
    description: 'Sin mirar a otro lado, ¡como un superhéroe!',
  },
  {
    id: 3,
    badgeBg: 'bg-[#34D374]',
    badgeText: 'text-[#073B1B]',
    CornerIcon: PartyPopper,
    cornerColor: 'text-[#16A34A]',
    title: '¡Estirarse como gatito y celebrar el avance!',
    description: 'Brazos arriba y festejo de victoria.',
  },
];

const MISSION_OPTIONS: MissionOption[] = [
  {
    id: 'A',
    text: 'Tirarse en el suelo a llorar diciendo que es demasiado trabajo.',
    isCorrect: false,
  },
  {
    id: 'B',
    title: '¡Opción B (Estrategia Pasito a Pasito!):',
    text: 'Poner música de fiesta y ordenar solo los legos durante 10 minutos. ¡Verás que recogiste casi todo sin darte cuenta!',
    isCorrect: true,
  },
  {
    id: 'C',
    text: 'Empujar todo debajo de la cama para esconderlo rápido.',
    isCorrect: false,
  },
];

export default function RelojDeDiezMinutosPage() {
  const [secondsLeft, setSecondsLeft] = useState<number>(600);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C'>('B');

  useEffect(() => {
    if (!isRunning || secondsLeft <= 0) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, secondsLeft]);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const progressPercentage = ((600 - secondsLeft) / 600) * 100;

  return (
    <div className="min-h-screen bg-[#FAF9FC] text-[#14132A] font-sans pb-12">
      <div className="max-w-[1060px] mx-auto px-5 sm:px-8 pt-6">
        <header className="flex items-center justify-between mb-6">
          <Link href="/GestionProyectos/page02">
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
              03 <span className="text-[#8E8CA8] font-medium">/ 06</span>
            </span>
            <div className="w-24 h-2 bg-[#DEDCF5] rounded-full overflow-hidden">
              <div className="w-[50%] h-full bg-[#D62848] rounded-full" />
            </div>
          </div>
        </header>

        <nav className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-7">
          <div className="bg-[#F2F1FA] rounded-full px-4 py-2.5 flex items-center gap-2.5 opacity-80">
            <span className="w-5 h-5 rounded-full bg-white text-[#5A5970] text-[11px] font-extrabold flex items-center justify-center shrink-0">
              1
            </span>
            <span className="text-[12px] font-bold text-[#4E4D65] truncate">
              1. ¿Qué es el tiempo?
            </span>
          </div>

          <div className="bg-[#6EE798] border-b-[3px] border-[#16A34A] rounded-full px-4 py-2.5 shadow-[0_6px_18px_rgba(22,163,74,0.16)] flex items-center gap-2.5">
            <span className="w-5 h-5 rounded-full bg-[#34D374] text-[#073B1B] flex items-center justify-center shrink-0">
              <Check className="w-3 h-3 stroke-[3]" />
            </span>
            <span className="text-[12px] font-extrabold text-[#073B1B] truncate">
              2. El Reloj de 10 Minutos
            </span>
          </div>

          <div className="bg-[#F2F1FA] rounded-full px-4 py-2.5 flex items-center gap-2.5 opacity-80">
            <span className="w-5 h-5 rounded-full bg-white text-[#5A5970] text-[11px] font-extrabold flex items-center justify-center shrink-0">
              3
            </span>
            <span className="text-[12px] font-bold text-[#4E4D65] truncate">
              3. El Cofre del Recreo
            </span>
          </div>

          <div className="bg-[#F2F1FA] rounded-full px-4 py-2.5 flex items-center gap-2.5 opacity-80">
            <span className="w-5 h-5 rounded-full bg-white text-[#5A5970] text-[11px] font-extrabold flex items-center justify-center shrink-0">
              4
            </span>
            <span className="text-[12px] font-bold text-[#4E4D65] truncate">
              4. La Fiesta de Logros
            </span>
          </div>
        </nav>

        <section className="relative overflow-hidden bg-white rounded-[26px] p-6 sm:px-8 sm:py-6 shadow-[0_12px_36px_rgba(28,25,68,0.04)] border border-[#F1EFF8] mb-8">
          <div
            className="pointer-events-none absolute -bottom-10 -right-6 w-52 h-52 rounded-full opacity-55"
            style={{
              background:
                'radial-gradient(circle, rgba(253,224,145,0.75) 0%, rgba(255,255,255,0) 70%)',
            }}
          />

          <div className="relative z-10 max-w-[680px]">
            <div className="inline-flex items-center gap-1.5 text-[10.5px] font-extrabold tracking-[0.08em] uppercase text-[#5E3BEE] mb-2">
              <Timer className="w-3.5 h-3.5 stroke-[2.4]" />
              <span>ESTRATEGIA RESILIENTE</span>
            </div>

            <h1 className="text-[22px] sm:text-[26px] font-extrabold text-[#14132A] tracking-tight mb-2">
              12. Gestión del tiempo — 2. El Reloj de 10 Minutos
            </h1>

            <p className="text-[14px] text-[#4E4D65] leading-relaxed">
              Una montaña parece gigante si la miras entera, pero si das un
              pasito a la vez de 10 minutos con tu reloj amigo, ¡cualquier tarea
              se hace fácil y divertida!
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 mb-10 items-start">
          <div className="lg:col-span-7 bg-white rounded-[28px] p-5 sm:p-7 shadow-[0_14px_40px_rgba(28,25,68,0.04)] border border-[#F1EFF8]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E6E3FC] text-[#4C2CE8] flex items-center justify-center shrink-0">
                  <Hourglass className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <h2 className="text-[16px] font-extrabold text-[#14132A] leading-tight">
                    El Taller del Reloj de Arena Mágico
                  </h2>
                  <p className="text-[11.5px] font-medium text-[#6A6882]">
                    Aprende el secreto de los pequeños exploradores
                  </p>
                </div>
              </div>

              <span className="bg-[#6EE798] text-[#073B1B] text-[11px] font-extrabold px-3.5 py-1 rounded-full">
                ¡Tú puedes!
              </span>
            </div>

            <div className="relative h-48 sm:h-56 rounded-2xl overflow-hidden bg-gradient-to-br from-[#F7E8D0] to-[#E6CFAF] mb-5 border border-black/5">
              <img
                src="https://placehold.co/800x400/F7E8D0/8C6218?text=Taller+del+Reloj+de+Arena+Magico"
                alt="El Taller del Reloj de Arena Mágico"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs px-3 py-1 rounded-full shadow-xs inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#1E1B4B]">
                <Hourglass className="w-3 h-3 text-[#D99B26]" />
                <span>Tiempo Mágico: 10 Minutos</span>
              </div>
            </div>

            <div className="mb-5">
              <div className="flex items-center gap-2 text-[13px] font-extrabold text-[#14132A] mb-3.5">
                <Hourglass className="w-4 h-4 text-[#5E3BEE]" />
                <span>El Truco de los Bloques de 10 Minutos</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {BLOCK_STEPS.map((step) => (
                  <div
                    key={step.id}
                    className="bg-[#F4F3FB] rounded-2xl p-3.5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <span
                          className={`w-6 h-6 rounded-full ${step.badgeBg} ${step.badgeText} text-[11px] font-extrabold flex items-center justify-center`}
                        >
                          {step.id}
                        </span>
                        <step.CornerIcon
                          className={`w-3.5 h-3.5 ${step.cornerColor}`}
                        />
                      </div>

                      <h3 className="text-[12px] font-extrabold text-[#14132A] leading-snug mb-1.5">
                        {step.title}
                      </h3>
                    </div>

                    <p className="text-[11px] text-[#5A5970] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#F4F3FB] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                  <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48">
                    <circle
                      cx="24"
                      cy="24"
                      r="19"
                      fill="none"
                      stroke="#E2E0F4"
                      strokeWidth="4.5"
                    />
                    <circle
                      cx="24"
                      cy="24"
                      r="19"
                      fill="none"
                      stroke="#16794C"
                      strokeWidth="4.5"
                      strokeDasharray={119.38}
                      strokeDashoffset={
                        119.38 *
                        (1 - (isRunning ? progressPercentage / 100 : 0.65))
                      }
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute text-[13px] font-extrabold text-[#16794C]">
                    3
                  </span>
                </div>

                <div>
                  <span className="block text-[15px] font-extrabold text-[#14132A] leading-tight">
                    {isRunning
                      ? `${formatTime(secondsLeft)} Restantes`
                      : '10:00 Minutos Mágicos'}
                  </span>
                  <span className="block text-[11px] font-medium text-[#6A6882]">
                    {isRunning
                      ? '¡Tú puedes, sigue concentrado!'
                      : 'Listo para arrancar cuando des la señal'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsRunning((prev) => !prev)}
                className="w-full sm:w-auto bg-[#F5C544] hover:bg-[#EEBA32] text-[#291C02] text-[12.5px] font-extrabold px-5 py-3 rounded-full shadow-[0_4px_0_#B88914] active:translate-y-[2px] active:shadow-none transition-all inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                {isRunning ? (
                  <>
                    <Pause className="w-4 h-4 stroke-[2.4]" />
                    <span>Pausar Mi Reloj</span>
                  </>
                ) : (
                  <>
                    <Timer className="w-4 h-4 stroke-[2.4]" />
                    <span className="text-left leading-tight">
                      ¡Encender Mi Reloj de 10
                      <br className="hidden sm:inline" /> Minutos! ✨
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-[28px] p-5 sm:p-7 shadow-[0_14px_40px_rgba(28,25,68,0.04)] border border-[#F1EFF8]">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <div className="inline-flex items-center gap-1.5 text-[10.5px] font-extrabold tracking-[0.08em] uppercase text-[#5E3BEE]">
                <Gamepad2 className="w-3.5 h-3.5 stroke-[2.3]" />
                <span>MISIÓN INTERACTIVA</span>
              </div>

              <span className="bg-[#F5C544] text-[#3A2804] text-[10.5px] font-extrabold px-3 py-0.5 rounded-full shadow-[0_2px_0_#C9971A]">
                +25 Puntos
              </span>
            </div>

            <h2 className="text-[19px] font-extrabold text-[#14132A] mb-4">
              El Cuarto Desordenado
            </h2>

            <div className="bg-[#EFEFFB] rounded-2xl p-4 mb-4 flex items-start gap-3">
              <HelpCircle className="w-5 h-5 text-[#5E3BEE] shrink-0 mt-0.5" />
              <p className="text-[12.5px] font-semibold text-[#23213D] leading-relaxed">
                Hay ropa y piezas de lego por todo el suelo y parece imposible
                de ordenar. ¿Cómo usas tu Reloj de 10 Minutos?
              </p>
            </div>

            <div className="space-y-3 mb-5">
              {MISSION_OPTIONS.map((opt) => {
                const isSelected = selectedOption === opt.id;
                const isCorrectSelected = isSelected && opt.isCorrect;

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedOption(opt.id)}
                    className={`w-full text-left rounded-2xl p-3.5 transition-all cursor-pointer flex items-start gap-3 ${
                      isCorrectSelected
                        ? 'bg-[#6EE798] border-2 border-[#16A34A] shadow-[0_4px_0_#15803D]'
                        : isSelected
                          ? 'bg-[#EAE8FA] border-2 border-[#5E3BEE]'
                          : 'bg-[#EFEFFB] border-2 border-transparent hover:bg-[#E7E5F8]'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${
                        isCorrectSelected
                          ? 'bg-[#073B1B] text-white'
                          : 'bg-white text-[#4E4D65]'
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
                            ? 'text-[#084520] font-semibold'
                            : 'text-[#3A3856] font-medium'
                        }`}
                      >
                        {opt.text}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="bg-[#FDF1D6] border border-[#F8E2B0] rounded-2xl p-3.5 mb-3.5 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#F5C544] text-[#3A2804] flex items-center justify-center shrink-0 shadow-2xs">
                <Award className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <span className="block text-[12px] font-extrabold text-[#14132A]">
                  🏅 Reloj de Oro de la Constancia
                </span>
                <span className="block text-[11px] font-semibold text-[#6A5A3B]">
                  +25 Resili-Puntos Añadidos al Cofre
                </span>
              </div>
            </div>

            <div className="bg-[#EFEFFB] rounded-2xl p-3.5 flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-[#5A32F5] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Brain className="w-4 h-4 stroke-[2.2]" />
              </div>
              <div>
                <span className="block text-[10px] font-extrabold tracking-[0.07em] uppercase text-[#5E3BEE] mb-0.5">
                  SABIDURÍA DE CEREBRITO:
                </span>
                <p className="text-[11.5px] font-bold text-[#1E1B4B] leading-relaxed">
                  &ldquo;Las cosas gigantes se conquistan con pequeños momentos
                  felices.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="flex items-center justify-between">
          <Link href="/GestionProyectos/page02">
            <button
              type="button"
              className="bg-[#EAE9FA] hover:bg-[#DFDDF7] transition-colors text-[#1E1B4B] text-[14px] font-bold px-6 py-3 rounded-full inline-flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.2]" />
              <span>Atrás</span>
            </button>
          </Link>

          <Link href="/GestionProyectos/page04">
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