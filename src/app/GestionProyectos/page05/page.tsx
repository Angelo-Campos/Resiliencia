'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Sun,
  Shield,
  Moon,
  CheckSquare,
  Check,
  BookOpen,
  Shirt,
  Sandwich,
  Footprints,
  Backpack,
  History,
} from 'lucide-react';
import Link from 'next/link';

interface ChecklistItem {
  id: number;
  label: string;
  checked: boolean;
  RightIcon: React.ElementType;
  rightIconColor: string;
}

interface MorningPlanOption {
  id: 'A' | 'B' | 'C';
  title?: string;
  description: string;
  helperText?: string;
  isExcellence: boolean;
}

const INITIAL_CHECKLIST: ChecklistItem[] = [
  {
    id: 1,
    label: 'Cuadernos y estuche guardados',
    checked: true,
    RightIcon: BookOpen,
    rightIconColor: 'text-[#16A34A]',
  },
  {
    id: 2,
    label: 'Ropa del cole doblada lista para poner',
    checked: true,
    RightIcon: Shirt,
    rightIconColor: 'text-[#7C3AED]',
  },
  {
    id: 3,
    label: 'Botella de agua y merienda elegida',
    checked: true,
    RightIcon: Sandwich,
    rightIconColor: 'text-[#B45309]',
  },
  {
    id: 4,
    label: 'Zapatos juntos listos para la aventura',
    checked: true,
    RightIcon: Footprints,
    rightIconColor: 'text-[#5A32F5]',
  },
];

const MORNING_OPTIONS: MorningPlanOption[] = [
  {
    id: 'A',
    description:
      'Despertar 10 minutos antes y buscar los calcetines corriendo por la casa.',
    isExcellence: false,
  },
  {
    id: 'B',
    title: '¡Opción B (Maestro del Tiempo Nocturno!):',
    description:
      'Dejar todo listo en 10 minutos antes de dormir para levantarse con calma, desayunar rico y salir sonriendo sin estrés.',
    helperText: '¡La mente descansa mejor sabiendo que todo está bajo control!',
    isExcellence: true,
  },
  {
    id: 'C',
    description:
      'Que papá o mamá busquen todo a las carreras mientras lloras.',
    isExcellence: false,
  },
];

export default function MiMochilaListaPage() {
  const [checklist, setChecklist] = useState<ChecklistItem[]>(INITIAL_CHECKLIST);
  const [selectedPlan, setSelectedPlan] = useState<'A' | 'B' | 'C'>('B');
  const [packConfirmed, setPackConfirmed] = useState<boolean>(false);

  const completedCount = checklist.filter((item) => item.checked).length;

  const toggleItem = (id: number) => {
    setChecklist((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF9FC] text-[#14132A] font-sans pb-12">
      <div className="max-w-[1060px] mx-auto px-5 sm:px-8 pt-6">
        <header className="flex items-center justify-between mb-7">
          <Link href="/GestionProyectos/page04">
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
              05 <span className="text-[#8E8CA8] font-medium">/ 06</span>
            </span>
            <div className="w-24 h-2 bg-[#DEDCF5] rounded-full overflow-hidden">
              <div className="w-[82%] h-full bg-[#D62848] rounded-full" />
            </div>
          </div>
        </header>

        <section className="bg-white rounded-[26px] p-6 sm:px-8 sm:py-6 shadow-[0_12px_36px_rgba(28,25,68,0.04)] border border-[#F1EFF8] mb-8">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="bg-[#5A32F5] text-white text-[10.5px] font-extrabold tracking-[0.04em] uppercase px-3 py-1 rounded-full inline-flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 stroke-[2.3]" />
              <span>PASO 4 DE 4 · RUTINAS MÁGICAS SIN PRISAS</span>
            </span>

            <span className="bg-[#6EE798] text-[#073B1B] text-[11px] font-extrabold px-3 py-1 rounded-full inline-flex items-center gap-1">
              <Sun className="w-3 h-3 text-[#073B1B]" />
              <span>Superpoder: Mañanas con Paz y Sonrisas</span>
            </span>
          </div>

          <h1 className="text-[26px] sm:text-[34px] font-extrabold text-[#14132A] tracking-tight leading-tight mb-2">
            12. Gestión del tiempo — 4. Mi Mochila Lista
          </h1>

          <p className="text-[14px] text-[#4E4D65] leading-relaxed max-w-[680px]">
            Preparar tus cosas la noche anterior hace que las mañanas sean
            mágicas: ¡despiertas tranquilo, sin carreras ni gritos de apuro!
          </p>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 mb-10 items-start">
          <div className="lg:col-span-6 bg-white rounded-[28px] p-5 sm:p-7 shadow-[0_14px_40px_rgba(28,25,68,0.04)] border border-[#F1EFF8]">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-11 rounded-xl bg-[#5A32F5] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Shield className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <span className="block text-[10px] font-extrabold tracking-[0.08em] uppercase text-[#5E3BEE] mb-0.5">
                    HÁBITO DE ÉXITO
                  </span>
                  <h2 className="text-[17px] sm:text-[18px] font-extrabold text-[#14132A] leading-tight">
                    El Escudo Nocturno de la Mochila Lista
                  </h2>
                </div>
              </div>

              <span className="bg-[#F5C544] text-[#3A2804] text-[10.5px] font-extrabold px-3 py-1 rounded-full shrink-0 text-center leading-tight">
                Antes de
                <br />
                dormir
              </span>
            </div>

            <div className="relative h-48 sm:h-52 rounded-2xl overflow-hidden bg-gradient-to-br from-[#D8E6F8] to-[#B7CBE8] mb-5 border border-black/5">
              <img
                src="https://placehold.co/800x400/D8E6F8/1E3A8A?text=Mi+Mochila+Lista"
                alt="Mi Mochila Lista"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs px-3 py-1 rounded-full shadow-xs inline-flex items-center gap-1.5 text-[11px] font-bold text-[#1E1B4B]">
                <Moon className="w-3 h-3 text-[#5A32F5]" />
                <span>10 minutos de noche = 1 hora de paz</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 mb-3.5">
              <div className="flex items-center gap-2 text-[13px] font-extrabold text-[#14132A]">
                <CheckSquare className="w-4 h-4 text-[#16A34A] stroke-[2.4]" />
                <span>La Lista de Verificación Mágica</span>
              </div>

              <span className="bg-[#DCFCE7] text-[#15803D] text-[11px] font-extrabold px-2.5 py-0.5 rounded-full">
                {completedCount} de {checklist.length} listos ✓
              </span>
            </div>

            <div className="space-y-2.5 mb-5">
              {checklist.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="w-full bg-[#F4F3FB] hover:bg-[#ECEAF8] transition-colors rounded-xl px-3.5 py-3 flex items-center justify-between gap-3 cursor-pointer text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        item.checked
                          ? 'bg-[#16A34A] text-white'
                          : 'bg-[#E2E0F4] text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <span className="text-[12px] font-bold text-[#1E1B4B] truncate">
                      {item.label}
                    </span>
                  </div>

                  <item.RightIcon
                    className={`w-4 h-4 shrink-0 ${item.rightIconColor}`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setPackConfirmed((prev) => !prev)}
              className="w-full bg-gradient-to-r from-[#5A32F5] to-[#6B48F5] hover:from-[#4F27E8] hover:to-[#5F3CE8] text-white text-[13.5px] font-extrabold py-3.5 px-6 rounded-full shadow-[0_4px_0_#3A1AB8] active:translate-y-[2px] active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Backpack className="w-4 h-4 stroke-[2.3]" />
              <span>
                {packConfirmed
                  ? '¡Mochila Lista! ¡A dormir tranquilo! 🌙'
                  : '¡Mochila Lista y Mente Tranquila! 🌙'}
              </span>
            </button>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="bg-white rounded-[28px] p-5 sm:p-7 shadow-[0_14px_40px_rgba(28,25,68,0.04)] border border-[#F1EFF8]">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="bg-[#F5C544] text-[#3A2804] text-[10px] font-extrabold tracking-[0.07em] uppercase px-2.5 py-0.5 rounded-md inline-flex items-center gap-1">
                  <History className="w-3 h-3 stroke-[2.3]" />
                  <span>MISIÓN FINAL</span>
                </span>

                <span className="text-[11px] font-medium text-[#6A6882]">
                  ¿Cómo reaccionas?
                </span>
              </div>

              <h2 className="text-[19px] font-extrabold text-[#14132A] mb-1.5">
                La Mañana de las Carreras
              </h2>

              <p className="text-[12px] text-[#4E4D65] leading-relaxed mb-4">
                Mañana tienes una excursión escolar temprano. Si dejas todo para
                la mañana, ¿qué puede pasar? ¿Cuál es tu plan sabio?
              </p>

              <div className="space-y-3">
                {MORNING_OPTIONS.map((opt) => {
                  const isSelected = selectedPlan === opt.id;
                  const isExcellenceSelected = isSelected && opt.isExcellence;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedPlan(opt.id)}
                      className={`w-full text-left rounded-2xl p-3.5 transition-all cursor-pointer ${
                        isExcellenceSelected
                          ? 'bg-white border-2 border-[#22C55E] shadow-[0_6px_18px_rgba(34,197,94,0.1)]'
                          : isSelected
                            ? 'bg-[#EAE8FA] border-2 border-[#5E3BEE]'
                            : 'bg-[#F4F3FB] border-2 border-transparent hover:bg-[#ECEAF8]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex items-start gap-2.5">
                          <span
                            className={`w-6 h-6 rounded-full text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${
                              isExcellenceSelected
                                ? 'bg-[#15803D] text-white'
                                : 'bg-[#E2E0F4] text-[#4E4D65]'
                            }`}
                          >
                            {opt.id}
                          </span>

                          <div>
                            {isExcellenceSelected && (
                              <span className="bg-[#6EE798] text-[#073B1B] text-[10px] font-extrabold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 mb-1.5">
                                <span>★ ¡ELECCIÓN DE EXCELENCIA!</span>
                              </span>
                            )}

                            {opt.title && (
                              <span className="block text-[12px] font-extrabold text-[#14132A] mb-0.5">
                                {opt.title}
                              </span>
                            )}

                            <p
                              className={`text-[11.5px] leading-relaxed ${
                                isExcellenceSelected
                                  ? 'text-[#1E1B4B] font-semibold'
                                  : 'text-[#4E4D65]'
                              }`}
                            >
                              {opt.description}
                            </p>

                            {opt.helperText && (
                              <span className="mt-1.5 inline-flex items-center gap-1 text-[10.5px] font-bold text-[#16A34A]">
                                <span>☺</span>
                                <span>{opt.helperText}</span>
                              </span>
                            )}
                          </div>
                        </div>

                        {isExcellenceSelected && (
                          <span className="w-5 h-5 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#FDE68A] via-[#F7C948] to-[#EAB308] rounded-[24px] p-5 sm:p-6 shadow-[0_6px_0_#B58208] border border-[#F3C64F] text-[#14132A]">
              <div className="flex items-start justify-between gap-3 mb-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#FFFBEB] border border-[#EAB308]/40 text-[#925E08] flex items-center justify-center shrink-0 shadow-2xs">
                    <Shield className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <span className="block text-[9.5px] font-extrabold tracking-[0.08em] uppercase text-[#784906]">
                      GRAN HAZAÑA
                    </span>
                    <h3 className="text-[15px] sm:text-[16px] font-extrabold text-[#14132A] leading-tight">
                      🌟 ¡TEMA 12 COMPLETADO!
                    </h3>
                  </div>
                </div>

                <span className="bg-[#FFFBEB] text-[#14132A] text-[11px] font-extrabold px-3 py-1 rounded-full shrink-0 shadow-2xs">
                  +25 Pts
                </span>
              </div>

              <p className="text-[11.5px] sm:text-[12px] text-[#291E05] leading-relaxed mb-4">
                Has conquistado los 4 superpoderes del tiempo:{' '}
                <strong className="font-extrabold">
                  Brújula de Prioridades, Reloj de 10 Minutos, Cofre del Recreo
                  y Mi Mochila Lista.
                </strong>{' '}
                ¡La Medalla Oficial del Guardián del Tiempo está lista para
                desbloquearse!
              </p>

              <div className="bg-[#F5D878]/85 rounded-full px-3 py-2 flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
                <div className="flex-1 h-2 bg-white/70 rounded-full overflow-hidden">
                  <div className="w-full h-full bg-[#16A34A] rounded-full" />
                </div>
                <span className="text-[10.5px] font-extrabold text-[#14132A] shrink-0">
                  100% Dominado
                </span>
              </div>
            </div>
          </div>
        </section>

        <footer className="flex items-center justify-between">
          <Link href="/GestionProyectos/page04">
            <button
              type="button"
              className="bg-[#EAE9FA] hover:bg-[#DFDDF7] transition-colors text-[#1E1B4B] text-[14px] font-bold px-6 py-3 rounded-full inline-flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.2]" />
              <span>Atrás</span>
            </button>
          </Link>

          <Link href="/GestionProyectos/page06">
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