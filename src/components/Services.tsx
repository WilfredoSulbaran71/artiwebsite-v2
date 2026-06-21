import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, MessageCircle, ExternalLink, ShieldCheck, Zap, Server, Globe2, Send, Cpu, CheckCircle } from 'lucide-react';

interface ServicesProps {
  onOpenBrief: (type: 'web' | 'auto') => void;
}

export default function Services({ onOpenBrief }: ServicesProps) {
  const [selectedHostingIndex, setSelectedHostingIndex] = useState(1);

  // Hosting plans specs
  const hostingPlans = [
    { name: 'Hosting Web Básico', specs: '⚡ CPanel, SSL Gratis, Backups semanales', price: '$2.50/mes', url: 'https://celeryhost.com/' },
    { name: 'Instancia n8n Gestionada', specs: '🤖 Ideal para automatizar, lista para usar', price: '$9.90/mes', url: 'https://celeryhost.com/n8n.html' },
    { name: 'Dominio .com / .net', specs: '🔒 Registro inmediato, DNS seguro, Soporte es', price: '$12.00/año', url: 'https://celeryhost.com/' }
  ];

  return (
    <div className="bg-brand-bg py-24 border-t border-brand-border" id="servicios">
      <div className="max-w-[1140px] mx-auto px-6 space-y-24">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="inline-block px-3 py-1 bg-acc-teal-bright/10 border border-acc-teal-bright/20 text-acc-teal-bright rounded-full font-mono text-[10px] font-bold uppercase tracking-widest">
            Nuestros Servicios
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight leading-none">
            Cuatro áreas. Un solo equipo.
          </h2>
          <p className="text-neutral-400 text-sm leading-relaxed">
            Te acompañamos en cada etapa de tu transformación digital, desde dar vida a tu marca en la web hasta optimizar tus flujos internos y hospedar tus sistemas.
          </p>
        </div>

        {/* 1. SERVICIOS PRINCIPALES: WEB & AUTOMATION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card: Web Design */}
          <div className="p-6 md:p-8 bg-brand-card/35 border border-brand-border rounded-3xl flex flex-col justify-between hover:border-acc-teal-bright/50 transition-colors z-10 group" id="service-card-web">
            <div className="space-y-6">
              {/* Badge Icon */}
              <div className="w-12 h-12 bg-acc-teal-bright/10 border border-acc-teal-bright/25 text-acc-teal-bright rounded-2xl flex items-center justify-center text-xl shadow-lg shadow-acc-teal-bright/5">
                🌐
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-xl text-white group-hover:text-acc-teal-bright transition-colors">
                  Diseño y Desarrollo Web
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Diseñamos portales corporativos, e-commerces y páginas OnePage rápidas, seguras y altamente responsivas. Optimizadas para SEO que convierten visitas en llamadas y ventas.
                </p>
              </div>

              {/* Scope properties tags */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {['OnePage', 'Corporativos', 'E-commerce', 'SEO Optimizados', 'Formularios Firestore'].map(tag => (
                  <span key={tag} className="text-[10px] font-semibold bg-brand-bg text-neutral-400 border border-brand-border px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-8 mt-auto border-t border-brand-border/60">
              <button
                onClick={() => onOpenBrief('web')}
                className="flex-1 py-3 bg-acc-teal-bright text-neutral-950 text-center font-display font-extrabold text-xs rounded-full hover:bg-acc-teal-bright/90 transition-all shadow-md shadow-acc-teal-bright/10 active:scale-95"
                id="request-brief-web-btn"
              >
                📋 Solicitar Brief Web
              </button>
              <a
                href="https://wa.me/584242508843?text=Hola%2C%20le%20escribo%20porque%20me%20gustar%C3%ADa%20cotizar%20un%20Dise%C3%B1o%20Web%20con%20Artiwebsite."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 bg-brand-bg border border-brand-border hover:border-sh-grey-1 text-white rounded-full text-xs font-display font-medium transition-colors"
              >
                <MessageCircle size={13} className="text-[#25D366]" /> Consulta WhatsApp
              </a>
            </div>
          </div>

          {/* Card: Process Automation */}
          <div className="p-6 md:p-8 bg-brand-card/35 border border-brand-border rounded-3xl flex flex-col justify-between hover:border-acc-gold/50 transition-colors z-10 group" id="service-card-auto">
            <div className="space-y-6">
              {/* Badge Icon */}
              <div className="w-12 h-12 bg-acc-gold/10 border border-acc-gold/25 text-acc-gold rounded-2xl flex items-center justify-center text-xl shadow-lg shadow-acc-gold/5">
                ⚙️
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-xl text-white group-hover:text-acc-gold transition-colors">
                  Automatización de Procesos
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Eliminamos procesos manuales y repetitivos que le quitan tiempo a tu equipo. Integramos tus herramientas diarias (CRMs, sheets, chats) usando Make (Integromat) y n8n de manera eficiente.
                </p>
              </div>

              {/* Scope properties tags */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {['Make', 'n8n Integración', 'WhatsApp Automation', 'CRMs Sync', 'Notificaciones Slack'].map(tag => (
                  <span key={tag} className="text-[10px] font-semibold bg-brand-bg text-neutral-400 border border-brand-border px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-8 mt-auto border-t border-brand-border/60">
              <button
                onClick={() => onOpenBrief('auto')}
                className="flex-1 py-3 bg-acc-gold text-neutral-950 text-center font-display font-extrabold text-xs rounded-full hover:bg-acc-gold/90 transition-all shadow-md shadow-acc-gold/10 active:scale-95"
                id="request-brief-auto-btn"
              >
                📋 Solicitar Brief Automatización
              </button>
              <a
                href="https://wa.me/584242508843?text=Hola%2C%20quisiera%20saber%20c%C3%B3mo%20automatizar%20un%20proceso%20operativo%20de%20mi%20negocio%20con%20n8n/Make."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 bg-brand-bg border border-brand-border hover:border-sh-grey-1 text-white rounded-full text-xs font-display font-medium transition-colors"
              >
                <MessageCircle size={13} className="text-[#25D366]" /> Cotizar por Chat
              </a>
            </div>
          </div>

        </div>

        {/* 2. PRODUCTOS PROPIOS (SAAS) */}
        <div className="space-y-12 border-t border-brand-border pt-24" id="saas">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="inline-block px-3 py-1 bg-acc-blue/10 border border-acc-blue/20 text-acc-blue rounded-full font-mono text-[10px] font-bold uppercase tracking-widest">
              Nuestros Productos Propios
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
              SaaS que hemos construido para ti.
            </h2>
            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
              Software de alto rendimiento diseñado y operado directamente por Artiwebsite para optimizar áreas clave en empresas del continente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* SaaS 1: Secret Keeper */}
            <div className="p-6 bg-brand-card/20 border border-brand-border rounded-2xl flex flex-col justify-between hover:bg-brand-card/45 hover:border-acc-teal-bright/35 transition-all z-10 animate-fadeIn" id="saas-card-secret">
              <div className="space-y-4">
                <span className="inline-block text-[9px] font-extrabold uppercase font-mono tracking-widest px-2.5 py-1 rounded-lg bg-acc-teal-bright/10 text-acc-teal-bright border border-acc-teal-bright/20">
                  🔐 Seguridad Cero-Conocimiento
                </span>
                <h3 className="font-display font-bold text-lg text-white">Secret Keeper</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Bóveda digital de contraseñas de alta seguridad. Cifrado simétrico AES-256 local en navegador, multi-empresa e intercambio de llaves de acceso en la nube.
                </p>
                <ul className="space-y-1.5 text-[11px] text-neutral-400">
                  <li className="flex items-center gap-1.5">✓ Cifrado AES-256 local</li>
                  <li className="flex items-center gap-1.5">✓ Soporte PWA instalable</li>
                  <li className="flex items-center gap-1.5">✓ Alianzas sincronizadas</li>
                </ul>
              </div>
              <div className="pt-6 border-t border-brand-border/60 mt-4 flex gap-2">
                <a
                  href="https://secret-keeper-336541522630.europe-west1.run.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 bg-brand-bg hover:bg-brand-card-light text-white border border-brand-border hover:border-acc-blue/40 text-center font-display font-bold text-xs rounded-xl inline-flex items-center justify-center gap-1 transition-colors"
                >
                  Probar App <ArrowUpRight size={12} />
                </a>
              </div>
            </div>

            {/* SaaS 2: Profesionalink */}
            <div className="p-6 bg-brand-card/20 border border-brand-border rounded-2xl flex flex-col justify-between hover:bg-brand-card/45 hover:border-acc-gold/35 transition-all z-10 animate-fadeIn" id="saas-card-link">
              <div className="space-y-4">
                <span className="inline-block text-[9px] font-extrabold uppercase font-mono tracking-widest px-2.5 py-1 rounded-lg bg-acc-gold/15 text-acc-gold border border-acc-gold/20">
                  🔗 Marca Personal
                </span>
                <h3 className="font-display font-bold text-lg text-white">Profesionalink</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Tu tarjeta de presentación digital interactiva premium. Centraliza tus redes, métodos de cobros, portafolio y contactos en un dominio ultra rápido y visualmente cautivador.
                </p>
                <ul className="space-y-1.5 text-[11px] text-neutral-400">
                  <li className="flex items-center gap-1.5">✓ Link-in-bio ultra adaptable</li>
                  <li className="flex items-center gap-1.5">✓ Métricas de clics en tiempo real</li>
                  <li className="flex items-center gap-1.5">✓ Landing de contacto directa</li>
                </ul>
              </div>
              <div className="pt-6 border-t border-brand-border/60 mt-4 flex gap-2">
                <a
                  href="https://ais-pre-zwdthn4j4tyzwjiwpwu6cc-371536075499.europe-west3.run.app/#/profesionalink"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 bg-brand-bg hover:bg-brand-card-light text-white border border-brand-border hover:border-acc-blue/40 text-center font-display font-bold text-xs rounded-xl inline-flex items-center justify-center gap-1 transition-colors"
                >
                  Probar App <ArrowUpRight size={12} />
                </a>
              </div>
            </div>

            {/* SaaS 3: Velospin */}
            <div className="p-6 bg-brand-card/20 border border-brand-border rounded-2xl flex flex-col justify-between hover:bg-brand-card/45 hover:border-acc-blue/35 transition-all z-10 animate-fadeIn" id="saas-card-velo">
              <div className="space-y-4">
                <span className="inline-block text-[9px] font-extrabold uppercase font-mono tracking-widest px-2.5 py-1 rounded-lg bg-acc-blue/10 text-acc-blue border border-acc-blue/20">
                  🚴 Centros Fitness & Spinning
                </span>
                <h3 className="font-display font-bold text-lg text-white">Velospin</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Motor de reservas y financiero para gimnasios de Spinning y estudios de ciclismo indoor. Reservas de bicicletas interactivas en mapas de sala, control de planes y pasarelas de pago.
                </p>
                <ul className="space-y-1.5 text-[11px] text-neutral-400">
                  <li className="flex items-center gap-1.5">✓ Mapa de bicicletas interactivo</li>
                  <li className="flex items-center gap-1.5">✓ Gestión de cuotas automáticas</li>
                  <li className="flex items-center gap-1.5">✓ Notificaciones push móviles</li>
                </ul>
              </div>
              <div className="pt-6 border-t border-brand-border/60 mt-4 flex gap-2">
                <a
                  href="https://control-y-reserva-de-spinning-118095867253.europe-west2.run.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 bg-brand-bg hover:bg-brand-card-light text-white border border-brand-border hover:border-acc-blue/40 text-center font-display font-bold text-xs rounded-xl inline-flex items-center justify-center gap-1 transition-colors"
                >
                  Probar App <ArrowUpRight size={12} />
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* 3. ALIANZA CELERYHOST */}
        <div className="space-y-12 border-t border-brand-border pt-24" id="hosting">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-gradient-to-r from-brand-card via-brand-card/60 to-brand-bg border border-brand-border p-6 md:p-8 rounded-3xl relative overflow-hidden">
            {/* Background cyber ring */}
            <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full border border-acc-teal-bright/15 select-none pointer-events-none transform translate-x-24 -translate-y-1/2 -z-10" />

            <div className="md:col-span-7 space-y-6">
              <span className="inline-block px-3 py-1 bg-gradient-to-r from-acc-blue/10 to-acc-teal-bright/15 text-acc-teal-bright rounded-lg font-mono text-[9px] font-bold uppercase tracking-widest">
                Infraestructura CeleryHost
              </span>
              <h3 className="font-display font-black text-2xl text-white">
                Infraestructura robusta con CeleryHost
              </h3>
              <p className="text-neutral-400 text-xs leading-relaxed max-w-lg">
                Gracias a nuestra alianza formal con <strong className="text-white font-semibold">CeleryHost</strong>, proveemos servidores VPS, hosting compartidos con cPanel y entornos optimizados para integraciones complejas en n8n con soporte técnico inmediato en español.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="flex items-center gap-2 text-xs font-mono text-neutral-300">
                  <CheckCircle size={14} className="text-acc-teal-bright" /> Uptime del 99.9%
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-neutral-300">
                  <CheckCircle size={14} className="text-acc-teal-bright" /> Soporte en Español
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-neutral-300">
                  <CheckCircle size={14} className="text-acc-teal-bright" /> WordPress & n8n
                </div>
              </div>

              <div className="pt-4 flex items-center gap-3">
                <a
                  href="https://celeryhost.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3 bg-acc-teal-bright text-neutral-950 font-display font-extrabold text-xs rounded-full inline-flex items-center gap-1 hover:bg-acc-teal-bright/95 transition-all shadow-md shadow-acc-teal-bright/10 active:scale-95"
                >
                  Visitar Website <ExternalLink size={12} />
                </a>
                <a
                  href="https://celeryhost.com/n8n.html"
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3 bg-brand-bg border border-brand-border hover:border-sh-grey-1 text-neutral-400 hover:text-white font-display font-bold text-xs rounded-full inline-flex items-center gap-1 transition-all"
                >
                  Planes de n8n
                </a>
              </div>
            </div>

            {/* Quick Pricing Table Component */}
            <div className="md:col-span-5 bg-brand-bg border border-brand-border p-6 rounded-2xl space-y-4">
              <h4 className="font-display font-extrabold text-xs text-neutral-400 tracking-wider uppercase">Planes de Hospedaje Populares</h4>
              <div className="flex flex-col gap-2.5">
                {hostingPlans.map((plan, index) => (
                  <div
                    key={plan.name}
                    className={`p-3 border rounded-xl flex items-center justify-between cursor-pointer transition-all ${
                      selectedHostingIndex === index
                        ? 'bg-brand-card border-acc-blue/80 shadow-md shadow-acc-blue/10'
                        : 'bg-brand-bg border-brand-border hover:border-sh-grey-1'
                    }`}
                    onClick={() => setSelectedHostingIndex(index)}
                  >
                    <div>
                      <span className="block text-xs font-bold text-white leading-tight">{plan.name}</span>
                      <span className="block text-[10px] text-neutral-500 font-mono mt-0.5">{plan.specs}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-xs font-mono font-extrabold text-acc-teal-bright">{plan.price}</span>
                      <a
                        href={plan.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[9px] text-neutral-400 hover:text-white underline font-semibold transition-colors mt-0.5 inline-block"
                      >
                        Contratar
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
