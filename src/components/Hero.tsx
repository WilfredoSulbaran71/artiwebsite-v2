import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronRight, CheckCircle2, Award, Zap, Globe } from 'lucide-react';

interface HeroProps {
  onOpenBrief: (type: 'web' | 'auto') => void;
}

export default function Hero({ onOpenBrief }: HeroProps) {
  // Stats definitions
  const stats = [
    { value: '95%', label: 'Retención de clientes', icon: '🤝' },
    { value: '75+', label: 'Proyectos realizados', icon: '🚀' },
    { value: '10+ Años', label: 'Liderando soluciones', icon: '🧠' },
  ];

  return (
    <header className="relative bg-brand-bg pt-32 pb-20 md:py-36 overflow-hidden">
      {/* Background glowing orb mesh */}
      <div className="absolute inset-0 bg-radial-[circle_80%_at_80%_40%] from-acc-blue/10 via-transparent to-transparent opacity-60 z-0" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-acc-teal-bright/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-[1140px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="md:col-span-7 space-y-6 text-left">
            
            {/* Tag alert */}
            <div className="inline-flex items-center gap-2 bg-acc-teal-bright/10 border border-acc-teal-bright/20 px-3.5 py-1.5 rounded-full">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-acc-teal-bright opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-acc-teal-bright"></span>
              </span>
              <span className="text-xs font-mono font-bold text-acc-teal-bright uppercase tracking-wide">
                Emprendimiento Digital • Latinoamérica
              </span>
            </div>

            {/* Display Heading */}
            <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-[1.05]">
              Tu presencia digital,<br />
              <span className="bg-gradient-to-r from-acc-teal-bright via-acc-blue to-acc-teal-deep bg-clip-text text-transparent">
                potenciada con IA.
              </span>
            </h1>

            {/* Description Paragraph */}
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-lg">
              En <strong className="text-white font-medium">Artiwebsite</strong> diseñamos, automatizamos y construimos soluciones digitales de alto impacto que impulsan tu negocio. Desde plataformas web estratégicas hasta integraciones operativas inteligentes.
            </p>

            {/* Actions array */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href="#servicios"
                className="px-6 py-3.5 bg-gradient-to-r from-acc-teal-bright to-acc-blue text-neutral-950 font-display font-extrabold rounded-full text-xs text-center transition-transform hover:scale-[1.01] hover:shadow-lg hover:shadow-acc-teal-bright/10 flex items-center justify-center gap-1.5"
              >
                Explorar Servicios <ArrowRight size={14} />
              </a>
              <a
                href="https://wa.me/584242508843?text=Hola%2C%20le%20escribo%20desde%20Artiwebsite%20para%20solicitar%20asesor%C3%ADa."
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 bg-brand-card border border-brand-border text-white font-display font-extrabold rounded-full text-xs text-center hover:bg-brand-card-light hover:border-sh-grey-1 transition-all flex items-center justify-center gap-1.5"
              >
                Agendar Consultoría
              </a>
            </div>

            {/* Brand Statistics */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-brand-border">
              {stats.map(stat => (
                <div key={stat.label} className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-lg">{stat.icon}</span>
                    <span className="font-display font-extrabold text-white text-lg sm:text-xl md:text-2xl tracking-tight">
                      {stat.value}
                    </span>
                  </div>
                  <p className="text-[10px] sm:text-xs text-neutral-500 font-medium leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

          </div>

          {/* Right Visual Floating Mockup Bento (col-span-5) */}
          <div className="md:col-span-5 relative w-full flex items-center justify-center">
            {/* Blurred ambient background behind mockup */}
            <div className="absolute inset-0 bg-acc-blue/15 rounded-3xl blur-[40px] mix-blend-screen transform -rotate-6 scale-95" />

            {/* Core Card box wrapper */}
            <div className="relative w-full max-w-sm bg-brand-card/65 border border-brand-border rounded-3xl p-6 backdrop-blur-xl shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-brand-border pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-acc-gold inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-acc-teal-bright inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-acc-blue inline-block" />
                </div>
                <span className="font-mono text-[9px] text-neutral-500 tracking-wider">Artiwork Flow v2.5</span>
              </div>

              <div className="space-y-3 pt-1">
                {/* Visual selector badges */}
                <div className="p-3.5 rounded-2xl bg-brand-bg border border-brand-border flex items-center gap-3 hover:border-acc-teal-bright/40 hover:bg-brand-bg/85 transition-all cursor-pointer group" onClick={() => onOpenBrief('web')}>
                  <div className="w-9 h-9 bg-acc-teal-bright/10 border border-acc-teal-bright/20 text-acc-teal-bright rounded-xl flex items-center justify-center text-sm">
                    🌐
                  </div>
                  <div className="flex-grow">
                    <span className="block text-xs font-semibold text-white">Diseño Web Profesional</span>
                    <span className="block text-[10px] text-neutral-500 font-mono mt-0.5">Sitios, Landing Pages & SEO</span>
                  </div>
                  <ChevronRight size={14} className="text-acc-teal-bright group-hover:translate-x-1 transition-transform" />
                </div>

                <div className="p-3.5 rounded-2xl bg-brand-bg border border-brand-border flex items-center gap-3 hover:border-acc-gold/40 hover:bg-brand-bg/85 transition-all cursor-pointer group" onClick={() => onOpenBrief('auto')}>
                  <div className="w-9 h-9 bg-acc-gold/10 border border-acc-gold/20 text-acc-gold rounded-xl flex items-center justify-center text-sm">
                    ⚙️
                  </div>
                  <div className="flex-grow">
                    <span className="block text-xs font-semibold text-white">Automatización Make/n8n</span>
                    <span className="block text-[10px] text-neutral-500 font-mono mt-0.5">Ahorro de horas y automatización</span>
                  </div>
                  <ChevronRight size={14} className="text-acc-gold group-hover:translate-x-1 transition-transform" />
                </div>

                <a
                  href="https://ariwebsite-portfolio-118095867253.europe-west2.run.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-2xl bg-brand-bg border border-brand-border flex items-center gap-3 hover:border-acc-blue/40 hover:bg-brand-bg/85 transition-all cursor-pointer group"
                >
                  <div className="w-9 h-9 bg-acc-blue/10 border border-acc-blue/20 text-acc-blue rounded-xl flex items-center justify-center text-sm">
                    🚀
                  </div>
                  <div className="flex-grow">
                    <span className="block text-xs font-semibold text-white">SaaS Solutions</span>
                    <span className="block text-[10px] text-neutral-500 font-mono mt-0.5">Secret Keeper, Profesionalink</span>
                  </div>
                  <ChevronRight size={14} className="text-acc-blue opacity-85 group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  href="https://celeryhost.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-2xl bg-brand-bg border border-brand-border flex items-center gap-3 hover:border-sh-grey-1/40 hover:bg-brand-bg/85 transition-all cursor-pointer group"
                >
                  <div className="w-9 h-9 bg-brand-card-light border border-sh-grey-1/20 text-sh-grey-3 rounded-xl flex items-center justify-center text-sm">
                    🌍
                  </div>
                  <div className="flex-grow">
                    <span className="block text-xs font-semibold text-white">CeleryHost Alliance</span>
                    <span className="block text-[10px] text-neutral-500 font-mono mt-0.5">Bases optimizadas de hosting n8n</span>
                  </div>
                  <ChevronRight size={14} className="text-sh-grey-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Back circle decoration wireframe */}
            <div className="absolute top-0 right-0 w-32 h-32 border-2 border-dashed border-brand-border rounded-full select-none -z-10 transform translate-x-12 -translate-y-8 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-24 h-24 border border-brand-border rounded-full select-none -z-10 transform -translate-x-6 translate-y-6 pointer-events-none" />
          </div>

        </div>
      </div>
    </header>
  );
}
