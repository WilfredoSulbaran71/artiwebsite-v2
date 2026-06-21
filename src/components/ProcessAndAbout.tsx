import React from 'react';
import Logo from './Logo';
import { Award, ShieldCheck, HeartHandshake, Eye, Sparkles } from 'lucide-react';

export default function ProcessAndAbout() {
  const steps = [
    {
      num: '01',
      title: 'Descubrimiento',
      desc: 'Analizamos a fondo tu nicho de mercado, objetivos de negocio e interacciones de usuarios para diseñar un camino estratégico claro.',
      color: 'border-acc-teal-bright text-acc-teal-bright'
    },
    {
      num: '02',
      title: 'Planificación',
      desc: 'Estructuramos mocks, wireframes y flujos automatizados de datos para que valides el comportamiento y la experiencia antes del despliegue.',
      color: 'border-acc-blue text-acc-blue'
    },
    {
      num: '03',
      title: 'Desarrollo & Lanzamiento',
      desc: 'Escribimos código limpio, robusto y escalable. Realizamos integraciones, pruebas en sandbox y realizamos el lanzamiento llave en mano.',
      color: 'border-acc-gold text-acc-gold'
    }
  ];

  const values = [
    { title: 'Enfoque Humano', desc: 'Trato directo de ingeniero a empresario. No vendemos plantillas; entendemos tu meta corporativa antes de sugerir tecnología.', icon: <HeartHandshake className="text-acc-teal-bright" size={16} /> },
    { title: 'Soluciones a Medida', desc: 'Sistemas limpios y adaptados 100% que evitan cargos recurrentes de herramientas genéricas de suscripción.', icon: <Award className="text-acc-blue" size={16} /> },
    { title: 'Transparencia de Datos', desc: 'Bases de datos seguras y administradas localmente sin intermediarios. Tu base operativa te pertenece para siempre.', icon: <ShieldCheck className="text-acc-gold" size={16} /> }
  ];

  const testimonials = [
    {
      stars: '★★★★★',
      text: '"Artiwebsite transformó por completo nuestra presencia. El portal corporativo no solo se ve de clase mundial, sino que gracias a la base de datos de captación de leads ya recibimos llamadas directas de clientes."',
      author: 'Carlos M.',
      role: 'Emprendedor • Venezuela',
      avatar: 'CM'
    },
    {
      stars: '★★★★★',
      text: '"La automatización de procesos mediante n8n que diseñó Wilfredo nos ahorra más de 12 horas operativas semanales de trabajo manual. Las alertas y el CRM sincronizado cambiaron nuestro flujo diario."',
      author: 'Laura R.',
      role: 'Gerente • Pyme de Servicios',
      avatar: 'LR'
    },
    {
      stars: '★★★★★',
      text: '"Profesionalink simplificó mi prospección independiente. Un solo link elegante y veloz donde todos mis servicios se integran perfectamente. Mi tasa de conversión de leads subió notablemente."',
      author: 'Andrea P.',
      role: 'Consultora de Negocios',
      avatar: 'AP'
    }
  ];

  return (
    <section className="bg-brand-card/10 border-t border-brand-border py-24" id="sobre">
      <div className="max-w-[1140px] mx-auto px-6 space-y-28">
        
        {/* SOBRE NOSOTROS */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          
          {/* Logo brand preview on left */}
          <div className="md:col-span-4 flex items-center justify-center p-8 bg-brand-bg border border-brand-border rounded-3xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-radial-[circle_40%_at_50%_50%] from-acc-teal-bright/15 to-transparent blur-[20px]" />
            <div className="relative flex flex-col items-center text-center space-y-4">
              <Logo size={120} />
              <div className="space-y-1">
                <span className="block text-xs font-mono font-bold text-acc-teal-bright tracking-widest uppercase">Artiwebsite</span>
                <span className="block text-[10px] text-neutral-500 font-mono">Real-time DB Solutions</span>
              </div>
            </div>
          </div>

          {/* Description biography on right */}
          <div className="md:col-span-8 space-y-6">
            <span className="inline-block px-3 py-1 bg-acc-teal-bright/10 text-acc-teal-bright border border-acc-teal-bright/20 rounded-full font-mono text-[9px] font-bold uppercase tracking-widest">
              Biografía & Filosofía
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
              Un emprendimiento que nace de la pasión por la tecnología útil.
            </h2>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Artiwebsite es un estudio de desarrollo de software libre liderado por el <strong className="text-white font-medium">Ing. Wilfredo Sulbarán</strong>. Con más de una década de experiencia analizando la arquitectura de TI en empresas de Venezuela y Latinoamérica, creemos en crear código que libere tiempo y maximice ingresos.
            </p>

            {/* Core Values grid list */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-brand-border/60">
              {values.map(val => (
                <div key={val.title} className="space-y-2 text-left">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 bg-brand-bg rounded-lg">{val.icon}</span>
                    <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider">{val.title}</h4>
                  </div>
                  <p className="text-[11px] text-neutral-400 leading-normal">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* PROCESO METODOLOGICO (3 Pasos) */}
        <div className="space-y-12 border-t border-brand-border pt-24">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="inline-block px-3 py-1 bg-acc-teal-bright/10 border border-acc-teal-bright/20 text-acc-teal-bright rounded-full font-mono text-[10px] font-bold uppercase tracking-widest">
              Metodología Ágil
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
              Un proceso claro, de inicio a fin.
            </h2>
            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
              Seguimos un marco de trabajo paso a paso para asegurarnos de que tu inversión en software responda exactamente a tus métricas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map(step => (
              <div
                key={step.num}
                className="bg-brand-bg border border-brand-border p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between hover:border-sh-grey-1/30 transition-all"
              >
                <div className="space-y-4">
                  <span className={`inline-block font-mono font-black text-2xl border-b-2 pb-1.5 ${step.color}`}>
                    {step.num}
                  </span>
                  <h3 className="font-display font-bold text-base text-white">{step.title}</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* TESTIMONIOS */}
        <div className="space-y-12 border-t border-brand-border pt-24">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
              Lo que dicen nuestros clientes de Latinoamérica
            </h2>
            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
              Casos reales de fundadores y gerentes que mejoraron su tracción comercial gracias y flujos gracias a Artiwebsite.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="p-6 bg-brand-card/25 border border-brand-border rounded-2xl flex flex-col justify-between hover:border-sh-grey-1/20 transition-all"
              >
                <div className="space-y-3">
                  <div className="text-acc-gold font-mono text-xs tracking-wider">{t.stars}</div>
                  <p className="text-xs italic text-neutral-300 leading-relaxed">
                    {t.text}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-6 mt-6 border-t border-brand-border/60">
                  <div className="w-9 h-9 bg-brand-bg border border-brand-border text-acc-teal-bright rounded-full flex items-center justify-center font-display font-extrabold text-xs">
                    {t.avatar}
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-white leading-tight">{t.author}</span>
                    <span className="block text-[10px] text-neutral-500">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
