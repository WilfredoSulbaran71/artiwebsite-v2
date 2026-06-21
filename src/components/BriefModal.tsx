import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { X, Check, ArrowRight, ArrowLeft, Mail, Phone, Calendar, Landmark, Sliders, Briefcase, Sparkles } from 'lucide-react';
import { Lead } from '../types';

interface BriefModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'web' | 'auto';
}

export default function BriefModal({ isOpen, onClose, type }: BriefModalProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Form states
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [presupuesto, setPresupuesto] = useState('');
  const [plazo, setPlazo] = useState('');
  const [referencias, setReferencias] = useState('');
  const [mensaje, setMensaje] = useState('');

  // Web design specific
  const [paginas, setPaginas] = useState<string[]>([]);
  
  // Automation specific
  const [herramientas, setHerramientas] = useState<string[]>([]);
  const [procesosAutomate, setProcesosAutomate] = useState('');

  const handlePageToggle = (page: string) => {
    setErrorMsg('');
    setPaginas(prev => prev.includes(page) ? prev.filter(p => p !== page) : [...prev, page]);
  };

  const handleToolToggle = (tool: string) => {
    setErrorMsg('');
    setHerramientas(prev => prev.includes(tool) ? prev.filter(t => t !== tool) : [...prev, tool]);
  };

  const handleSubmit = async () => {
    if (!nombre.trim() || !email.trim() || !mensaje.trim()) {
      setErrorMsg('⚠️ Por favor completa todos los campos obligatorios (*).');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');
    try {
      const briefData: Lead = {
        nombre,
        apellido: apellido || '',
        email,
        telefono: telefono || '',
        servicio: type === 'web' ? 'Diseño y Desarrollo Web' : 'Automatización de Procesos',
        mensaje: type === 'web' 
          ? `Brief Web Layouts: ${paginas.join(', ')}. Mensaje: ${mensaje}` 
          : `Brief de Automatización. Procesos: ${procesosAutomate}. Herramientas: ${herramientas.join(', ')}. Mensaje: ${mensaje}`,
        status: 'Nuevo',
        type: type === 'web' ? 'web_brief' : 'auto_brief',
        date: serverTimestamp(),
        // Extra meta-fields
        presupuesto: presupuesto || '',
        plazo: plazo || '',
        referencias: referencias || '',
        ...(type === 'auto' ? { procesosAutomate } : {})
      };

      await addDoc(collection(db, 'leads'), briefData);
      setIsSuccess(true);
    } catch (error) {
      console.error("Error saving brief to Firestore: ", error);
      setErrorMsg('❌ Error al enviar el formulario. Por favor comunícate vía WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setStep(1);
    setIsSuccess(false);
    setErrorMsg('');
    setNombre('');
    setApellido('');
    setEmail('');
    setTelefono('');
    setPresupuesto('');
    setPlazo('');
    setReferencias('');
    setMensaje('');
    setPaginas([]);
    setHerramientas([]);
    setProcesosAutomate('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Underlay Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-neutral-950/80 backdrop-blur-md"
          id="brief-modal-backdrop"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-brand-card border border-brand-border rounded-3xl overflow-hidden shadow-2xl z-10"
          id="brief-modal-content"
        >
          {/* Header */}
          <div className="flex justify-between items-center px-6 py-5 border-b border-brand-border bg-brand-bg/40">
            <div className="flex items-center gap-2">
              <span className="text-xl">
                {type === 'web' ? '🌐' : '⚙️'}
              </span>
              <h3 className="font-display font-bold text-lg text-white">
                {type === 'web' ? 'Brief — Diseño y Desarrollo Web' : 'Brief — Automatización de Procesos'}
              </h3>
            </div>
            <button
              onClick={handleClose}
              className="p-2 text-neutral-400 hover:text-white hover:bg-brand-card-light rounded-full transition-colors"
              id="close-brief-btn"
            >
              <X size={18} />
            </button>
          </div>

          {/* Success State */}
          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 text-center flex flex-col items-center justify-center min-h-[440px]"
            >
              <div className="w-16 h-16 bg-acc-teal-bright/10 border border-acc-teal-bright/25 text-acc-teal-bright rounded-full flex items-center justify-center text-3xl mb-6 shadow-lg shadow-acc-teal-bright/5">
                ✓
              </div>
              <h4 className="font-display font-extrabold text-2xl text-white mb-2">
                ¡Brief Recibido con Éxito!
              </h4>
              <p className="text-neutral-400 text-sm max-w-md mx-auto mb-8 z-10">
                Hemos guardado tu información en nuestro sistema de bases de datos de Artiwebsite. Analizaremos tu caso y te contactaremos en menos de 24 horas.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
                <a
                  href={`https://wa.me/584242508843?text=Hola%2C%20acabo%20de%20completar%20el%20brief%20de%20${type === 'web' ? 'Dise%C3%B1o%20Web' : 'Automatizaci%C3%B3n'}%20en%20la%20p%C3%A1gina%20web%20para%20mi%20proyecto.`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#25D366] hover:bg-[#1eb558] text-white font-display font-bold rounded-full text-xs transition-all active:scale-95 shadow-md shadow-[#25D366]/10"
                >
                  💬 Avisar por WhatsApp
                </a>
                <button
                  onClick={handleClose}
                  className="flex-1 py-3.5 bg-brand-bg hover:bg-brand-card-light text-neutral-300 hover:text-white border border-brand-border font-display font-bold rounded-full text-xs transition-all"
                >
                  Cerrar Ventana
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="p-6 md:p-8">
              {/* Stepper Progress */}
              <div className="flex items-center gap-3 mb-8">
                {[1, 2, 3].map(item => (
                  <div key={item} className="flex-1 flex items-center gap-1">
                    <div
                      className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                        step >= item ? 'bg-acc-teal-bright' : 'bg-brand-border'
                      }`}
                    />
                    <span className={`text-[10px] font-mono font-bold ${step === item ? 'text-acc-teal-bright' : 'text-neutral-600'}`}>
                      0{item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Steps views */}
              <div className="min-h-[280px]">
                {/* Step 1: Contact Details */}
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-4"
                  >
                    <div className="mb-4">
                      <h4 className="font-display font-bold text-white text-base flex items-center gap-2">
                        <Sparkles size={16} className="text-acc-teal-bright" />
                        Información de contacto básica
                      </h4>
                      <p className="text-xs text-neutral-400 mt-1">
                        Cuéntanos quién eres para poder ponernos en contacto contigo.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-bold text-neutral-400 tracking-wider uppercase">Nombre *</label>
                        <div className="relative">
                          <input
                            type="text"
                            value={nombre}
                            onChange={e => {
                              setErrorMsg('');
                              setNombre(e.target.value);
                            }}
                            placeholder="Tu nombre"
                            className="w-full bg-brand-bg border border-brand-border hover:border-sh-grey-1 focus:border-acc-teal-bright focus:ring-1 focus:ring-acc-teal-bright rounded-xl py-3 px-4 text-white text-sm outline-none transition-colors"
                            required
                          />
                        </div>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-bold text-neutral-400 tracking-wider uppercase">Apellido</label>
                        <input
                          type="text"
                          value={apellido}
                          onChange={e => setApellido(e.target.value)}
                          placeholder="Tu apellido"
                          className="w-full bg-brand-bg border border-brand-border hover:border-sh-grey-1 focus:border-acc-teal-bright focus:ring-1 focus:ring-acc-teal-bright rounded-xl py-3 px-4 text-white text-sm outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-bold text-neutral-400 tracking-wider uppercase">Email Corporativo *</label>
                        <div className="relative">
                          <span className="absolute left-4 top-3.5 text-neutral-500">
                            <Mail size={16} />
                          </span>
                          <input
                            type="email"
                            value={email}
                            onChange={e => {
                              setErrorMsg('');
                              setEmail(e.target.value);
                            }}
                            placeholder="tuemail@compania.com"
                            className="w-full bg-brand-bg border border-brand-border hover:border-sh-grey-1 focus:border-acc-teal-bright focus:ring-1 focus:ring-acc-teal-bright rounded-xl py-3 pl-11 pr-4 text-white text-sm outline-none transition-colors"
                            required
                          />
                        </div>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-bold text-neutral-400 tracking-wider uppercase">WhatsApp / Teléfono</label>
                        <div className="relative">
                          <span className="absolute left-4 top-3.5 text-neutral-500">
                            <Phone size={16} />
                          </span>
                          <input
                            type="text"
                            value={telefono}
                            onChange={e => setTelefono(e.target.value)}
                            placeholder="+58 424 000 0000"
                            className="w-full bg-brand-bg border border-brand-border hover:border-sh-grey-1 focus:border-acc-teal-bright focus:ring-1 focus:ring-acc-teal-bright rounded-xl py-3 pl-11 pr-4 text-white text-sm outline-none transition-colors"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Scope Specifics */}
                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-4"
                  >
                    {type === 'web' ? (
                      <>
                        <div className="mb-2">
                          <h4 className="font-display font-bold text-white text-base">¿Qué tipo de sitio web requieres?</h4>
                          <p className="text-xs text-neutral-400 mt-0.5">Selecciona una o más opciones para estimar la estructura.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          {['OnePage', 'Corporativo completo', 'Tienda Virtual (E-commerce)', 'Blog / Portal de Noticias', 'Landing Page de Venta', 'Portafolio Profesional'].map(opt => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handlePageToggle(opt)}
                              className={`p-3 text-left rounded-xl border text-xs font-medium transition-all flex items-center justify-between ${
                                paginas.includes(opt)
                                  ? 'bg-acc-teal-bright/15 border-acc-teal-bright text-acc-teal-bright font-bold'
                                  : 'bg-brand-bg border-brand-border text-neutral-300 hover:border-sh-grey-1'
                              }`}
                            >
                              <span>{opt}</span>
                              {paginas.includes(opt) && <Check size={14} />}
                            </button>
                          ))}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="mb-2">
                          <h4 className="font-display font-bold text-white text-base">¿Qué procesos operativos buscas automatizar?</h4>
                          <p className="text-xs text-neutral-400 mt-0.5">Por ejemplo: Envío automático de facturas, creación de contactos en CRM, alertas de stock.</p>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <textarea
                            value={procesosAutomate}
                            onChange={e => {
                              setErrorMsg('');
                              setProcesosAutomate(e.target.value);
                            }}
                            placeholder="Ej: Deseo que cada vez que alguien me escriba a WhatsApp, se guarde la consulta en un Google Sheet y me notifique a través de Slack..."
                            className="w-full bg-brand-bg border border-brand-border hover:border-sh-grey-1 focus:border-acc-teal-bright focus:ring-1 focus:ring-acc-teal-bright rounded-xl py-3 px-4 text-white text-sm outline-none transition-colors resize-none h-24"
                          />
                        </div>

                        <div className="mb-2 pt-2">
                          <h5 className="font-display font-bold text-xs tracking-wider uppercase text-neutral-400">¿Qué herramientas utilizas actualmente?</h5>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {['Google Sheets', 'WhatsApp Business', 'Gmail', 'Make', 'n8n', 'Airtable', 'HubSpot', 'Trello', 'Slack', 'Otros CRMs', 'Notion', 'Zapier'].map(tool => (
                            <button
                              key={tool}
                              type="button"
                              onClick={() => handleToolToggle(tool)}
                              className={`p-2.5 text-center rounded-xl border text-[11px] transition-all ${
                                herramientas.includes(tool)
                                  ? 'bg-brand-card border-acc-gold text-acc-gold font-bold'
                                  : 'bg-brand-bg border-brand-border hover:border-sh-grey-1 text-neutral-400'
                              }`}
                            >
                              {tool}
                            </button>
                          ))}
                        </div>
                      </>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-bold text-neutral-400 tracking-wider uppercase flex items-center gap-1">
                          <Landmark size={12} />
                          Presupuesto Estimado
                        </label>
                        <select
                          value={presupuesto}
                          onChange={e => setPresupuesto(e.target.value)}
                          className="w-full bg-brand-bg border border-brand-border focus:border-acc-teal-bright focus:ring-1 focus:ring-acc-teal-bright rounded-xl py-3 px-4 text-white text-sm outline-none transition-colors cursor-pointer"
                        >
                          <option value="">Seleccione presupuesto...</option>
                          <option value="Menos de $350">Presupuesto inicial (Menos de $350 USD)</option>
                          <option value="$350 - $800">Empresario ($350 - $800 USD)</option>
                          <option value="$800 - $1.500">Corporativo ($800 - $1.500 USD)</option>
                          <option value="Más de $1.500">Enterprise (Más de $1.500 USD)</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-bold text-neutral-400 tracking-wider uppercase flex items-center gap-1">
                          <Calendar size={12} />
                          Plazo de Finalización
                        </label>
                        <select
                          value={plazo}
                          onChange={e => setPlazo(e.target.value)}
                          className="w-full bg-brand-bg border border-brand-border focus:border-acc-teal-bright focus:ring-1 focus:ring-acc-teal-bright rounded-xl py-3 px-4 text-white text-sm outline-none transition-colors cursor-pointer"
                        >
                          <option value="">Seleccione plazo...</option>
                          <option value="Urgente">Urgente (menos de 7 días)</option>
                          <option value="1 a 2 semanas">Normal (1 a 2 semanas)</option>
                          <option value="3 a 4 semanas">Flexible (3 a 4 semanas)</option>
                          <option value="Sin fecha fija">Sin fecha fija</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: References & Comments */}
                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-4"
                  >
                    <div className="mb-2">
                      <h4 className="font-display font-bold text-white text-base">Comentarios adicionales y referencias</h4>
                      <p className="text-xs text-neutral-400 mt-0.5">Ayúdanos a entender mejor el contexto de tu idea.</p>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-bold text-neutral-400 tracking-wider uppercase flex items-center gap-1">
                        Referencias o Inspiraciones
                      </label>
                      <input
                        type="text"
                        value={referencias}
                        onChange={e => setReferencias(e.target.value)}
                        placeholder="Ej: apple.com, stripe.com, un competidor local..."
                        className="w-full bg-brand-bg border border-brand-border hover:border-sh-grey-1 focus:border-acc-teal-bright focus:ring-1 focus:ring-acc-teal-bright rounded-xl py-3 px-4 text-white text-sm outline-none transition-colors placeholder:text-neutral-600"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-bold text-neutral-400 tracking-wider uppercase">
                        Detalles específicos o notas *
                      </label>
                      <textarea
                        value={mensaje}
                        onChange={e => {
                          setErrorMsg('');
                          setMensaje(e.target.value);
                        }}
                        placeholder="Escribe brevemente un resumen del proyecto, objetivos de negocio claves, etc..."
                        className="w-full bg-brand-bg border border-brand-border hover:border-sh-grey-1 focus:border-acc-teal-bright focus:ring-1 focus:ring-acc-teal-bright rounded-xl py-3 px-4 text-white text-sm outline-none transition-colors resize-none h-32 placeholder:text-neutral-600"
                        required
                      />
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Error messages overlay */}
              {errorMsg && (
                <div className="text-xs text-red-400 bg-brand-bg border border-red-950/40 py-2.5 px-4 rounded-xl flex items-center gap-2 mb-4">
                  {errorMsg}
                </div>
              )}

              {/* Actions Footer */}
              <div className="mt-8 pt-5 border-t border-brand-border flex items-center justify-between">
                <div>
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMsg('');
                        setStep(prev => prev - 1);
                      }}
                      className="inline-flex items-center gap-1 px-4 py-2 text-xs font-semibold text-neutral-400 hover:text-white transition-colors"
                      id="prev-brief-step"
                    >
                      <ArrowLeft size={14} /> Atrás
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={() => {
                        if (step === 1 && (!nombre.trim() || !email.trim())) {
                          setErrorMsg('⚠️ Completa el nombre y correo para continuar.');
                          return;
                        }
                        setErrorMsg('');
                        setStep(prev => prev + 1);
                      }}
                      className="inline-flex items-center gap-1 px-5 py-2.5 bg-brand-bg border border-brand-border hover:bg-brand-card-light text-white font-display font-bold rounded-xl text-xs transition-colors"
                      id="next-brief-step"
                    >
                      Siguiente <ArrowRight size={14} />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-acc-teal-bright to-acc-blue text-neutral-950 font-display font-extrabold rounded-xl text-xs transition-transform hover:scale-[1.02] active:scale-95 shadow-md shadow-acc-teal-bright/10 disabled:opacity-50"
                      id="submit-brief-btn"
                    >
                      {isSubmitting ? 'Procesando...' : 'Enviar Brief →'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
