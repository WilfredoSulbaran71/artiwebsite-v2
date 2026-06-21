import React, { useState } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Send, CheckCircle2, MessageSquare, AlertTriangle, Linkedin, Mail, Phone, Globe } from 'lucide-react';
import Logo from './Logo';

export default function ContactForm() {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [servicio, setServicio] = useState('');
  const [mensaje, setMensaje] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nombre.trim() || !email.trim() || !servicio || !mensaje.trim()) {
      setFeedbackMsg('⚠️ Rellene todos los campos obligatorios antes de continuar.');
      return;
    }

    setIsSubmitting(true);
    setFeedbackMsg('');

    try {
      await addDoc(collection(db, 'leads'), {
        nombre,
        apellido,
        email,
        telefono,
        servicio,
        mensaje,
        status: 'Nuevo',
        type: 'contacto',
        date: serverTimestamp()
      });

      setIsSuccess(true);
      setNombre('');
      setApellido('');
      setEmail('');
      setTelefono('');
      setServicio('');
      setMensaje('');
    } catch (err) {
      console.error("Error saving lead to Firestore:", err);
      setFeedbackMsg('❌ No pudimos guardar la solicitud. Intente escribirnos por WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-brand-card/10 border-t border-brand-border py-24 relative" id="contacto">
      {/* Background glowing particles mesh effect */}
      <div className="absolute inset-0 bg-radial-[circle_40%_at_20%_90%] from-acc-gold/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-[1140px] mx-auto px-6 space-y-24">
        
        {/* Contact Form structure */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          {/* Left info column */}
          <div className="md:col-span-5 space-y-6 text-left">
            <span className="inline-block px-3 py-1 bg-acc-teal-bright/10 text-acc-teal-bright border border-acc-teal-bright/20 rounded-full font-mono text-[9px] font-bold uppercase tracking-widest">
              Hablemos
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight leading-tight">
              ¿Listo para dar el siguiente paso?
            </h2>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">
              Cuéntanos qué requiere tu proyecto y responderemos con una propuesta técnica a medida en menos de 24 horas.
            </p>

            {/* Channels lists */}
            <div className="space-y-4 pt-4 border-t border-brand-border/60" id="contact-channels-info">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-bg border border-brand-border flex items-center justify-center text-lg">
                  💬
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-mono font-bold tracking-wider text-neutral-500">WhatsApp</span>
                  <a href="https://wa.me/584242508843" target="_blank" rel="noreferrer" className="block text-sm font-semibold text-white hover:underline">
                    +58 424 250 8843
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-bg border border-brand-border flex items-center justify-center text-lg">
                  📧
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-mono font-bold tracking-wider text-neutral-500">Email Directo</span>
                  <a href="mailto:wilartiwebsite@gmail.com" className="block text-sm font-semibold text-white hover:underline select-all">
                    wilartiwebsite@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-bg border border-brand-border flex items-center justify-center text-lg">
                  🌍
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-mono font-bold tracking-wider text-neutral-500">Cobertura Global</span>
                  <span className="block text-sm font-semibold text-neutral-300">
                    Soporte Remoto • Latinoamérica
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <a
                href="https://wa.me/584242508843?text=Hola%2C%20le%20contacto%20desde%20la%20p%C3%A1gina%20web%20para%20una%20reuni%C3%B3n..."
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 bg-brand-bg hover:bg-brand-card border border-brand-border hover:border-sh-grey-1 text-white font-display font-extrabold rounded-full text-xs flex items-center justify-center gap-2 transform active:scale-95 transition-all shadow-md"
              >
                <MessageSquare size={14} className="text-[#25D366]" /> Chat de WhatsApp Directo
              </a>
            </div>
          </div>

          {/* Right form container column */}
          <div className="md:col-span-7 bg-brand-card/30 border border-brand-border rounded-3xl p-6 md:p-8" id="contact-form-container">
            {isSuccess ? (
              <div className="text-center py-12 space-y-5" id="form-success-state">
                <div className="w-14 h-14 bg-acc-teal-bright/10 border border-acc-teal-bright/25 text-acc-teal-bright rounded-full flex items-center justify-center text-xl mx-auto shadow-inner">
                  ✓
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-xl text-white">¡Inquiry Enviada Exitosamente!</h3>
                  <p className="text-neutral-400 text-xs mt-1.5 max-w-sm mx-auto">
                    Los datos se guardaron de manera segura en nuestra base de datos relacional de Firebase. Te contactaremos en menos de 24 horas laborables.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsSuccess(false)}
                  className="px-5 py-2.5 bg-brand-bg hover:bg-brand-card-light text-xs font-display font-bold text-neutral-300 hover:text-white border border-brand-border rounded-lg transition-colors"
                >
                  Volver a consultar
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4" id="main-contact-form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-neutral-400 tracking-wider uppercase">Nombre *</label>
                    <input
                      type="text"
                      value={nombre}
                      onChange={e => setNombre(e.target.value)}
                      placeholder="Tu nombre"
                      className="w-full bg-brand-bg border border-brand-border hover:border-sh-grey-1 focus:border-acc-teal-bright focus:ring-1 focus:ring-acc-teal-bright rounded-xl py-3 px-4 text-xs text-white outline-none transition-all placeholder:text-neutral-600"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-neutral-400 tracking-wider uppercase">Apellido</label>
                    <input
                      type="text"
                      value={apellido}
                      onChange={e => setApellido(e.target.value)}
                      placeholder="Tu apellido"
                      className="w-full bg-brand-bg border border-brand-border hover:border-sh-grey-1 focus:border-acc-teal-bright focus:ring-1 focus:ring-acc-teal-bright rounded-xl py-3 px-4 text-xs text-white outline-none transition-all placeholder:text-neutral-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-neutral-400 tracking-wider uppercase">Email Corporativo *</label>
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="nombre@empresa.com"
                      className="w-full bg-brand-bg border border-brand-border hover:border-sh-grey-1 focus:border-acc-teal-bright focus:ring-1 focus:ring-acc-teal-bright rounded-xl py-3 px-4 text-xs text-white outline-none transition-all placeholder:text-neutral-600"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-neutral-400 tracking-wider uppercase">WhatsApp</label>
                    <input
                      type="text"
                      value={telefono}
                      onChange={e => setTelefono(e.target.value)}
                      placeholder="+58 424 000 0000"
                      className="w-full bg-brand-bg border border-brand-border hover:border-sh-grey-1 focus:border-acc-teal-bright focus:ring-1 focus:ring-acc-teal-bright rounded-xl py-3 px-4 text-xs text-white outline-none transition-all placeholder:text-neutral-600"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-neutral-400 tracking-wider uppercase">Servicio de interés *</label>
                  <select
                    value={servicio}
                    onChange={e => setServicio(e.target.value)}
                    className="w-full bg-brand-bg border border-brand-border hover:border-sh-grey-1 focus:border-acc-teal-bright focus:ring-1 focus:ring-acc-teal-bright rounded-xl py-3 px-4 text-xs text-white outline-none transition-all cursor-pointer"
                    required
                  >
                    <option value="">Selecciona interés...</option>
                    <option value="Diseño y Desarrollo Web">Diseño y Desarrollo Web</option>
                    <option value="Automatización de Procesos">Automatización de Procesos</option>
                    <option value="Soluciones SaaS Propias">Soluciones SaaS Propias</option>
                    <option value="Hosting o Dominios CeleryHost">Hosting o Dominios CeleryHost</option>
                    <option value="Consulta Técnica General">Consulta Técnica General</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-neutral-400 tracking-wider uppercase">Mensaje o Requerimientos *</label>
                  <textarea
                    value={mensaje}
                    onChange={e => setMensaje(e.target.value)}
                    placeholder="Cuéntanos un poco sobre tu necesidad de negocio..."
                    className="w-full bg-brand-bg border border-brand-border hover:border-sh-grey-1 focus:border-acc-teal-bright focus:ring-1 focus:ring-acc-teal-bright rounded-xl py-3 px-4 text-xs text-white outline-none transition-all h-28 resize-none font-sans placeholder:text-neutral-600"
                    required
                  />
                </div>

                {feedbackMsg && (
                  <div className="text-xs text-neutral-300 bg-brand-bg border border-brand-border py-2.5 px-4 rounded-xl flex items-center gap-2">
                    {feedbackMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-gradient-to-r from-acc-teal-bright to-acc-blue text-neutral-950 font-display font-extrabold text-xs rounded-full hover:shadow-lg hover:shadow-acc-teal-bright/15 shadow-inner transition-transform hover:scale-[1.01] pointer-events-auto active:scale-95"
                >
                  {isSubmitting ? 'Enviando...' : 'Enviar Consulta →'}
                </button>
              </form>
            )}
          </div>

        </div>

        {/* FOOTER */}
        <footer className="border-t border-brand-border pt-16 pb-8 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Logo size={36} />
                <span className="font-display font-extrabold text-white text-sm">Artiwebsite</span>
              </div>
              <p className="text-[11px] text-neutral-500 leading-relaxed max-w-xs">
                Sistemas, automatización inteligente, SaaS y hosting operados bajo un mismo estándar de calidad y confidencialidad.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-[11px] font-bold text-neutral-400 tracking-wider uppercase">Servicios</h4>
              <ul className="space-y-2 text-[11px] text-neutral-500">
                <li><a href="#servicios" className="hover:text-white transition-colors">Diseño Web</a></li>
                <li><a href="#servicios" className="hover:text-white transition-colors">Automatización Make / n8n</a></li>
                <li><a href="#saas" className="hover:text-white transition-colors">Soluciones SaaS</a></li>
                <li><a href="#hosting" className="hover:text-white transition-colors">Planes de Hosting</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-[11px] font-bold text-neutral-400 tracking-wider uppercase">Lanzamientos</h4>
              <ul className="space-y-2 text-[11px] text-neutral-500">
                <li><a href="#saas" className="hover:text-white transition-colors">Secret Keeper</a></li>
                <li><a href="#saas" className="hover:text-white transition-colors">Profesionalink</a></li>
                <li><a href="#saas" className="hover:text-white transition-colors">Velospin Central</a></li>
              </ul>
            </div>

            <div className="space-y-3 col-span-1 md:col-start-4">
              <h4 className="text-[11px] font-bold text-neutral-400 tracking-wider uppercase">Directorio Directo</h4>
              <div className="flex items-center gap-2">
                <a
                  href="https://wa.me/584242508843"
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 bg-brand-bg border border-brand-border hover:bg-brand-card-light text-[#25D366] rounded-lg transition-colors text-xs inline-flex items-center gap-1 font-bold"
                >
                  <MessageSquare size={12} /> WhatsApp
                </a>
                <a
                  href="mailto:wilartiwebsite@gmail.com"
                  className="p-1.5 bg-brand-bg border border-brand-border hover:bg-brand-card-light text-white rounded-lg transition-colors text-xs hover:border-acc-blue/40"
                >
                  📧 Correo
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-10 border-t border-brand-border/60">
            <span className="text-[10px] text-neutral-600 font-mono">
              © {new Date().getFullYear()} Artiwebsite • Ing. Wilfredo Sulbarán. Todos los derechos reservados.
            </span>
            <span className="text-[9px] text-neutral-700 font-mono tracking-wide">
              Desarrollado en Venezuela para Emprendedores Globales. Hub de Base de Datos Seguro.
            </span>
          </div>

        </footer>

      </div>
    </section>
  );
}
