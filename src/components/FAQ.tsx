import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: '¿Qué servicios ofrece Artiwebsite?',
      a: 'Artiwebsite ofrece cuatro áreas de servicio especializadas: diseño y desarrollo web totalmente responsivo, automatizaciones de procesos mediante Make y n8n, soluciones de software SaaS para propósitos específicos (Secret Keeper, Profesionalink y Velospin) y provisión de hosting administrado y registro de dominios en alianza formal con CeleryHost.'
    },
    {
      q: '¿Cuánto tiempo toma desarrollar un sitio web?',
      a: 'El cronograma de desarrollo se ajusta al alcance del proyecto. Un sitio web de tipo OnePage / Landing Page toma típicamente entre 5 y 7 días hábiles. Sitios corporativos completos o portales de e-commerce pueden requerir de 2 a 4 semanas. Los plazos para automatizaciones operativas varían según la cantidad de herramientas a conectar.'
    },
    {
      q: '¿Cómo puedo solicitar un servicio?',
      a: 'Puedes completar los briefs interactivos que tenemos en cada área o rellenar el formulario de contacto directo en esta página. También puedes enviarnos un mensaje rápido por el chat de WhatsApp y te atenderemos en menos de 24 horas.'
    },
    {
      q: '¿Ofrecen soporte después de la entrega?',
      a: 'Sí, por supuesto. Cada sistema o sitio web entregado incluye 30 días de garantía técnica ante cualquier falla. Adicionalmente, ofrecemos convenientes contratos de mantenimiento mensual opcionales, que cubren actualizaciones del servidor, copias de seguridad de las bases de datos y soporte correctivo.'
    },
    {
      q: '¿Trabajan con clientes fuera de Venezuela?',
      a: 'Sí, prestamos consultoría y desarrollo 100% remoto para clientes de toda Latinoamérica (Colombia, Chile, Panamá, México, entre otros) y habla hispana. Aceptamos métodos de pago flexibles incluyendo divisas, Binance Pay, transferencias directas y criptomonedas.'
    },
    {
      q: '¿Dónde puedo ver los precios del catálogo?',
      a: 'No cobramos tarifas fijas genéricas porque cada empresa tiene retos distintos de integración. Ajustamos la solución técnica a tu capacidad presupuestaria inicial, maximizando los retornos de inversión. Completa un brief o escríbenos directamente y te daremos un estimado exacto sin compromiso.'
    }
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(prev => prev === index ? null : index);
  };

  return (
    <section className="bg-brand-bg py-24 border-t border-brand-border" id="faq">
      <div className="max-w-[760px] mx-auto px-6 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="inline-block px-3 py-1 bg-acc-teal-bright/10 text-acc-teal-bright border border-acc-teal-bright/20 rounded-full font-mono text-[9px] font-bold uppercase tracking-widest">
            F.A.Q.
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
            Preguntas Frecuentes
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm">
            Respuestas directas a las dudas recurrentes sobre nuestra metodología y bases operativas.
          </p>
        </div>

        {/* Accordion Rows */}
        <div className="space-y-3.5" id="faq-accordion-list">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-brand-card/25 border border-brand-border hover:border-sh-grey-1/30 rounded-2xl overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => handleToggle(idx)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-display font-semibold text-xs sm:text-sm text-white select-none"
                  id={`faq-btn-${idx}`}
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle size={14} className="text-acc-teal-bright opacity-75 shrink-0" />
                    {faq.q}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown size={16} className="text-neutral-500" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-1 text-xs text-neutral-400 font-sans border-t border-brand-border/40 leading-relaxed font-medium">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
