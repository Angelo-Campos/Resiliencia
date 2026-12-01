'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Hourglass,
  Lightbulb,
  Clock,
  Sparkles,
  Pointer,
  Star,
  Gamepad2,
  Calendar,
  CheckCircle2,
  Smile,
  Sun,
  Award,
  ThumbsUp,
  Check,
  Heart,
  Compass,
  CompassIcon,
  Layers,
  ShieldCheck,
  Backpack,
} from 'lucide-react';
import Link from 'next/link';

interface StepItem {
  id: number;
  badgeText: string;
  badgeBg: string;
  badgeTextCol: string;
  topIconBg: string;
  topIconCol: string;
  TopIcon: React.ElementType;
  imagePlaceholderBg: string;
  imageUrl: string;
  pillIcon: React.ElementType;
  pillText: string;
  title: string;
  subtitle: string;
  subtitleCol: string;
  description: string;
  footerIcon: React.ElementType;
  footerIconCol: string;
  footerText: string;
  btnBg: string;
  btnTextCol: string;
  btnShadow: string;
}

const STEPS_DATA: StepItem[] = [
  {
    id: 1,
    badgeText: 'Paso 1',
    badgeBg: 'bg-[#FBF0D9]',
    badgeTextCol: 'text-[#8C6218]',
    topIconBg: 'bg-[#E5B83B]',
    topIconCol: 'text-[#3D2B05]',
    TopIcon: Star,
    imagePlaceholderBg: 'from-[#F6E6CE] to-[#E8D2B5]',
    imageUrl: 'https://placehold.co/400x240/F6E6CE/8C6218?text=Brujula+Dorada',
    pillIcon: Compass,
    pillText: 'Brújula Dorada',
    title: '1. Primero lo Primero',
    subtitle: 'La brújula de prioridades',
    subtitleCol: 'text-[#6B48F5]',
    description:
      'Hago primero lo importante (deberes y guardar juguetes) para luego disfrutar jugando con la...',
    footerIcon: CheckCircle2,
    footerIconCol: 'text-[#16A34A]',
    footerText: 'Misión lista',
    btnBg: 'bg-[#F5C544]',
    btnTextCol: 'text-[#3A2804]',
    btnShadow: 'shadow-[0_3px_0_#C9971A]',
  },
  {
    id: 2,
    badgeText: 'Paso 2',
    badgeBg: 'bg-[#EAE7FE]',
    badgeTextCol: 'text-[#4C2CE8]',
    topIconBg: 'bg-[#4C2CE8]',
    topIconCol: 'text-white',
    TopIcon: Hourglass,
    imagePlaceholderBg: 'from-[#E2E8F8] to-[#D4DCF5]',
    imageUrl: 'https://placehold.co/400x240/E2E8F8/4C2CE8?text=Reloj+10+Min',
    pillIcon: Layers,
    pillText: 'Pasitos cortos',
    title: '2. Reloj de 10 Minutos',
    subtitle: 'Pequeños pasos para metas',
    subtitleCol: 'text-[#6B48F5]',
    description:
      'Una tarea grande parece una montaña, pero si la divido en ratitos de 10 minutos con mi...',
    footerIcon: Clock,
    footerIconCol: 'text-[#6B48F5]',
    footerText: '10 min mágicos',
    btnBg: 'bg-[#5A32F5]',
    btnTextCol: 'text-white',
    btnShadow: 'shadow-[0_3px_0_#3A1AB8]',
  },
  {
    id: 3,
    badgeText: 'Paso 3',
    badgeBg: 'bg-[#DCF7E6]',
    badgeTextCol: 'text-[#137A3D]',
    topIconBg: 'bg-[#4ADE80]',
    topIconCol: 'text-[#0B3B1E]',
    TopIcon: Gamepad2,
    imagePlaceholderBg: 'from-[#E4F5E8] to-[#D0ECD7]',
    imageUrl: 'https://placehold.co/400x240/E4F5E8/137A3D?text=Cofre+Recreo',
    pillIcon: ShieldCheck,
    pillText: 'Energía creativa',
    title: '3. El Cofre del Recreo',
    subtitle: 'Tiempo para jugar y descansar',
    subtitleCol: 'text-[#6B48F5]',
    description:
      'Jugar, pintar y correr es tan vital como estudiar. ¡El descanso recarga el motor de la creatividad',
    footerIcon: Smile,
    footerIconCol: 'text-[#16A34A]',
    footerText: 'Diversión pura',
    btnBg: 'bg-[#34D374]',
    btnTextCol: 'text-[#09361B]',
    btnShadow: 'shadow-[0_3px_0_#1D9E50]',
  },
  {
    id: 4,
    badgeText: 'Paso 4',
    badgeBg: 'bg-[#ECEAFE]',
    badgeTextCol: 'text-[#4C2CE8]',
    topIconBg: 'bg-[#E5E2FD]',
    topIconCol: 'text-[#4C2CE8]',
    TopIcon: Calendar,
    imagePlaceholderBg: 'from-[#E8E5F8] to-[#D9D4F0]',
    imageUrl: 'https://placehold.co/400x240/E8E5F8/4C2CE8?text=Mochila+Lista',
    pillIcon: Backpack,
    pillText: 'Rutina nocturna',
    title: '4. Mi Mochila Lista',
    subtitle: 'Organizar mi rutina diaria',
    subtitleCol: 'text-[#6B48F5]',
    description:
      'Preparar los colores y la mochila la noche anterior me regala mañanas sin carreras ni sustos...',
    footerIcon: Sun,
    footerIconCol: 'text-[#9CA3AF]',
    footerText: 'Mañanas felices',
    btnBg: 'bg-[#E5B83B]',
    btnTextCol: 'text-[#3A2804]',
    btnShadow: 'shadow-[0_3px_0_#B58919]',
  },
];

export default function GestionDelTiempoPage() {
  const [missionCompleted, setMissionCompleted] = useState(false);
  const [selectedStep, setSelectedStep] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#FAF9FC] text-[#1A1A2E] font-sans relative overflow-x-hidden pb-12">
      <div
        className="pointer-events-none absolute top-0 right-0 w-[420px] h-[420px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(253,230,180,0.65) 0%, rgba(250,249,252,0) 70%)',
        }}
      />

      <div className="max-w-[1060px] mx-auto px-5 sm:px-8 pt-6 relative z-10">
        <header className="flex items-center justify-between mb-9">
          <Link href="/temas">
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
              01 <span className="text-[#8E8CA8] font-medium">/ 06</span>
            </span>
            <div className="w-24 h-2 bg-[#DEDCF5] rounded-full overflow-hidden">
              <div className="w-[22%] h-full bg-[#D62848] rounded-full" />
            </div>
          </div>
        </header>

        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-[0.08em] uppercase text-[#5E3BEE] mb-2">
              <Hourglass className="w-3.5 h-3.5 fill-[#5E3BEE]/20" />
              <span>AVENTURA INFANTIL DE LA CALMA</span>
            </div>
            <h1 className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-[#14132A] leading-tight mb-2.5">
              12. Gestión del tiempo
            </h1>
            <p className="text-[#4E4D65] text-[15px] leading-relaxed max-w-[520px]">
              Aprende a repartir tus horas mágicas del día para aprender,
              divertirte y descansar sin prisas ni agobios.
            </p>
          </div>

          <div className="bg-white rounded-2xl px-5 py-3.5 shadow-[0_8px_28px_rgba(30,27,75,0.05)] border border-[#F1EFF8] flex items-center gap-5 self-start md:self-auto">
            <div>
              <span className="block text-[10px] font-bold tracking-[0.07em] uppercase text-[#8E8CA8] mb-0.5">
                RUTA DEL MÓDULO
              </span>
              <span className="text-[16px] font-extrabold text-[#16794C]">
                80% completado
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#16794C]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#16794C]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#16794C]" />
              <span className="w-3 h-3 rounded-full bg-[#F5B027] ring-4 ring-[#FDECC8]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#E3E1F0]" />
            </div>
          </div>
        </section>

        <section className="bg-white rounded-[28px] p-6 sm:px-10 sm:py-8 shadow-[0_14px_40px_rgba(28,25,68,0.04)] border border-[#F2F0F9] mb-10">
          <div className="flex flex-col md:flex-row items-center gap-7 sm:gap-10">
            <div className="relative shrink-0">
              <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-gradient-to-b from-[#EAF4FC] to-[#DCEBFA] border-4 border-white shadow-[0_10px_25px_rgba(30,27,75,0.08)] flex items-center justify-center overflow-hidden">
                <img
                  src="https://placehold.co/300x300/E5F1FB/2A4365?text=Tic-Toc"
                  alt="Amigo Tic-Toc"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute -top-1 -right-1 w-9 h-9 rounded-full bg-[#F5B82E] border-2 border-white shadow-md flex items-center justify-center text-[#3D2B05]">
                <Clock className="w-4 h-4 stroke-[2.3]" />
              </div>

              <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#4ADE80] text-[#083B1C] text-[11px] font-extrabold px-3 py-1 rounded-full shadow-sm border-2 border-white flex items-center gap-1">
                <Heart className="w-3 h-3 fill-[#083B1C]" />
                <span>¡Amigo Tic-Toc!</span>
              </div>
            </div>

            <div className="flex-1 w-full">
              <div className="inline-flex items-center gap-1.5 bg-[#FAF8F2] border border-[#EFECE1] text-[#3A374C] text-[12px] font-bold px-3.5 py-1 rounded-full mb-3">
                <Lightbulb className="w-3.5 h-3.5 text-[#D99B26]" />
                <span>Secreto del Guardián del Tiempo</span>
              </div>

              <div className="bg-[#F9F8FC] rounded-2xl p-5 sm:px-6 sm:py-5 border border-[#F0EEF8] mb-3.5">
                <p className="text-[16px] sm:text-[18px] font-semibold text-[#1B1A30] leading-relaxed">
                  “El tiempo es como un{' '}
                  <span className="text-[#C88A1E] underline decoration-[#C88A1E] decoration-2 underline-offset-4">
                    tesoro diario
                  </span>
                  : si lo organizas con cariño y paciencia, ¡te alcanza para
                  jugar sin fin, hacer tareas con calma y soñar bonito!”
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-[12px] font-semibold text-[#4E4D65] pl-1">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#5E3BEE]" />
                  <span>24 horas mágicas cada día</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span>¡Cero prisas, más risas!</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <div>
              <span className="block text-[10px] font-extrabold tracking-[0.09em] uppercase text-[#5E3BEE] mb-1">
                TUS 4 SUPERPODERES
              </span>
              <h2 className="text-[22px] sm:text-[24px] font-extrabold text-[#14132A]">
                Explora los pasos mágicos
              </h2>
            </div>

            <div className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#5A5970]">
              <Pointer className="w-4 h-4 text-[#6B48F5]" />
              <span>Pulsa cualquier tarjeta para aprender</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STEPS_DATA.map((step) => {
              const isSelected = selectedStep === step.id;
              return (
                <article
                  key={step.id}
                  onClick={() => setSelectedStep(step.id)}
                  className={`bg-white rounded-[24px] p-4 border transition-all duration-200 flex flex-col justify-between cursor-pointer shadow-[0_10px_28px_rgba(28,25,68,0.04)] hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(28,25,68,0.08)] ${
                    isSelected
                      ? 'border-[#5E3BEE] ring-2 ring-[#5E3BEE]/20'
                      : 'border-[#F1EFF8]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`${step.badgeBg} ${step.badgeTextCol} text-[11px] font-extrabold px-3 py-1 rounded-full`}
                      >
                        {step.badgeText}
                      </span>
                      <div
                        className={`w-8 h-8 rounded-full ${step.topIconBg} ${step.topIconCol} flex items-center justify-center shadow-xs`}
                      >
                        <step.TopIcon className="w-4 h-4 stroke-[2.2]" />
                      </div>
                    </div>

                    <div
                      className={`relative h-32 rounded-2xl bg-gradient-to-br ${step.imagePlaceholderBg} overflow-hidden mb-3.5 border border-black/5`}
                    >
                      <img
                        src={step.imageUrl}
                        alt={step.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-2 left-2 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-lg shadow-xs flex items-center gap-1.5 text-[10px] font-bold text-[#1E1B4B]">
                        <step.pillIcon className="w-3 h-3 text-[#5E3BEE]" />
                        <span>{step.pillText}</span>
                      </div>
                    </div>

                    <h3 className="text-[16px] font-extrabold text-[#14132A] leading-snug mb-0.5">
                      {step.title}
                    </h3>
                    <p
                      className={`text-[11px] font-bold ${step.subtitleCol} mb-2`}
                    >
                      {step.subtitle}
                    </p>
                    <p className="text-[12px] text-[#53526B] leading-relaxed line-clamp-3 mb-4">
                      {step.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F4F3FA] flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5A5970]">
                      <step.footerIcon
                        className={`w-3.5 h-3.5 ${step.footerIconCol}`}
                      />
                      <span>{step.footerText}</span>
                    </span>

                    <Link href={`/GestionProyectos/page0${step.id + 1}`}>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedStep(step.id);
                        }}
                        className={`${step.btnBg} ${step.btnTextCol} ${step.btnShadow} active:translate-y-[2px] active:shadow-none transition-all text-[11px] font-extrabold px-3.5 py-1.5 rounded-full inline-flex items-center gap-1 cursor-pointer`}
                      >
                        <span>Explorar</span>
                        <ArrowRight className="w-3 h-3 stroke-[2.5]" />
                      </button>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="bg-white rounded-[22px] p-4 sm:px-6 sm:py-4 shadow-[0_10px_30px_rgba(28,25,68,0.04)] border border-[#F1EFF8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-full bg-[#F5C544] flex items-center justify-center text-[#3D2B05] shrink-0 shadow-xs">
              <Award className="w-5 h-5 stroke-[2.2]" />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 mb-0.5">
                <span className="text-[10px] font-extrabold tracking-[0.07em] uppercase text-[#B57B14]">
                  MISIÓN ESPECIAL DE HOY
                </span>
                <span className="bg-[#ECE9FE] text-[#4C2CE8] text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                  +25 Estrellas
                </span>
              </div>
              <p className="text-[13.5px] sm:text-[14px] font-bold text-[#14132A]">
                ¿Lograste guardar tus juguetes hoy en menos de 10 minutos con
                música divertida?
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMissionCompleted((prev) => !prev)}
            className={`shrink-0 self-end sm:self-auto px-5 py-2.5 rounded-full text-[12px] font-extrabold inline-flex items-center gap-2 transition-all cursor-pointer ${
              missionCompleted
                ? 'bg-[#16A34A] text-white shadow-[0_3px_0_#0E6B30]'
                : 'bg-[#4ADE80] hover:bg-[#3BD171] text-[#073B1B] shadow-[0_3px_0_#22A352]'
            } active:translate-y-[2px] active:shadow-none`}
          >
            {missionCompleted ? (
              <>
                <Check className="w-4 h-4 stroke-[2.5]" />
                <span>¡Misión completada!</span>
              </>
            ) : (
              <>
                <ThumbsUp className="w-3.5 h-3.5 stroke-[2.3]" />
                <span>¡Sí, lo logré!</span>
              </>
            )}
          </button>
        </section>

        <footer className="flex items-center justify-between">
          <Link href="/temas">
            <button
              type="button"
              className="bg-[#EAE9FA] hover:bg-[#DFDDF7] transition-colors text-[#1E1B4B] text-[14px] font-bold px-6 py-3 rounded-full inline-flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.2]" />
              <span>Atrás</span>
            </button>
          </Link>

          <Link href="/GestionProyectos/page02">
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