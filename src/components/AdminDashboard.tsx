import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { db } from '../lib/firebase';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { Lead, LeadStatus } from '../types';
import { Eye, EyeOff, Search, FileText, CheckCircle2, RefreshCw, Trash2, Edit3, MessageCircle, Calendar, ShieldCheck, DoorOpen, LayoutGrid, AlertCircle } from 'lucide-react';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminDashboard({ isOpen, onClose }: AdminDashboardProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  const [leads, setLeads] = useState<Lead[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'contacto' | 'web_brief' | 'auto_brief'>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  const [editingLeadId, setEditingLeadId] = useState<string | null>(null);
  const [tempNotes, setTempNotes] = useState('');

  // Passcode login validation
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === 'Arti@2026') {
      setIsAuthenticated(true);
      setErrorMsg('');
    } else {
      setErrorMsg('⚠️ Código de acceso incorrecto. Intenta de nuevo.');
    }
  };

  // Sync leads real-time from Firestore when authenticated
  useEffect(() => {
    if (!isAuthenticated || !isOpen) return;

    const q = query(collection(db, 'leads'), orderBy('date', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data: Lead[] = [];
      snapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() } as Lead);
      });
      setLeads(data);
    }, (error) => {
      console.error("Firestore leads sync failed: ", error);
    });

    return () => unsubscribe();
  }, [isAuthenticated, isOpen]);

  // Handle status update
  const handleStatusChange = async (leadId: string, newStatus: LeadStatus) => {
    try {
      const leadRef = doc(db, 'leads', leadId);
      await updateDoc(leadRef, { status: newStatus });
    } catch (error) {
      console.error("Error updating status: ", error);
      alert('Error al actualizar el estado.');
    }
  };

  // Start Note Edit
  const startEditingNotes = (lead: Lead) => {
    setEditingLeadId(lead.id || null);
    setTempNotes(lead.notes || '');
  };

  // Save Note Update
  const saveNotes = async (leadId: string) => {
    try {
      const leadRef = doc(db, 'leads', leadId);
      await updateDoc(leadRef, { notes: tempNotes });
      setEditingLeadId(null);
    } catch (error) {
      console.error("Error saving notes: ", error);
      alert('Error al guardar notas.');
    }
  };

  // Delete lead
  const handleDeleteLead = async (leadId: string) => {
    if (!confirm('¿Estás seguro de que deseas eliminar este prospecto permanentemente de tu base de datos?')) return;
    try {
      await deleteDoc(doc(db, 'leads', leadId));
    } catch (error) {
      console.error("Error deleting document: ", error);
      alert('Error al eliminar el prospecto.');
    }
  };

  // Format Firestore date safely
  const formatDate = (dateValue: any) => {
    if (!dateValue) return 'Pendiente';
    if (dateValue.toDate) {
      return dateValue.toDate().toLocaleString('es-VE', { timeZone: 'America/Caracas' });
    }
    return new Date(dateValue).toLocaleString();
  };

  // Filtering leads
  const filteredLeads = leads.filter(lead => {
    const matchesSearch = 
      lead.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (lead.apellido && lead.apellido.toLowerCase().includes(searchQuery.toLowerCase())) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.mensaje.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesTab = activeTab === 'all' ? true : lead.type === activeTab;
    const matchesStatus = statusFilter === 'all' ? true : lead.status === statusFilter;

    return matchesSearch && matchesTab && matchesStatus;
  });

  const stats = {
    total: leads.length,
    newer: leads.filter(l => l.status === 'Nuevo').length,
    contacted: leads.filter(l => l.status === 'Contactado').length,
    closed: leads.filter(l => l.status === 'Cerrado').length,
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden">
        {/* Underlay Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-neutral-950/90 backdrop-blur-md"
          id="admin-dashboard-backdrop"
        />

        {/* Auth check / Window container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97 }}
          className="relative w-full max-w-6xl h-[90vh] bg-brand-card border border-brand-border rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col"
          id="admin-dashboard-content"
        >
          {/* Close Header */}
          <div className="flex justify-between items-center px-6 py-4 border-b border-brand-border bg-brand-bg/50 z-20">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-acc-gold to-acc-teal-bright flex items-center justify-center text-xs">
                💻
              </div>
              <div>
                <h3 className="font-display font-extrabold text-sm text-white tracking-wider flex items-center gap-1.5 uppercase">
                  Artiwebsite Leads Hub <span className="text-[10px] bg-brand-bg border border-brand-border text-acc-teal-bright px-2 py-0.5 rounded-full font-mono normal-case font-bold">Production DB</span>
                </h3>
                <p className="text-[10px] text-neutral-400 font-mono mt-0.5">Base de datos de Wilfredo Sulbarán</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-neutral-400 hover:text-white hover:bg-brand-card-light rounded-full transition-colors font-sans text-xs"
              id="close-admin-btn"
            >
              ⨉
            </button>
          </div>

          {!isAuthenticated ? (
            /* LOGIN SCREEN */
            <div className="flex-1 flex flex-col items-center justify-center p-8 bg-gradient-to-b from-brand-bg to-brand-card">
              <motion.form
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                onSubmit={handleLoginSubmit}
                className="w-full max-w-md p-8 bg-brand-card rounded-2xl border border-brand-border shadow-xl text-center space-y-6"
                id="admin-login-form"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-bg border border-brand-border mx-auto flex items-center justify-center text-acc-teal-bright shadow-inner text-xl">
                  🔒
                </div>
                <div>
                  <h4 className="font-display font-black text-xl text-white">Acceso Operativo Seguro</h4>
                  <p className="text-xs text-neutral-400 mt-1 max-w-xs mx-auto">
                    Panel privado de leads y briefs para Artiwebsite. Ingrese su código de acceso.
                  </p>
                </div>

                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-[10px] font-bold text-neutral-400 tracking-wider uppercase">Código de Acceso (Passcode)</label>
                  <input
                    type="password"
                    value={passcode}
                    onChange={e => setPasscode(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-brand-bg border border-brand-border focus:border-acc-teal-bright focus:ring-1 focus:ring-acc-teal-bright rounded-xl py-3 px-4 text-center text-white text-lg tracking-widest outline-none transition-colors font-mono"
                    required
                    autoFocus
                  />
                </div>

                {errorMsg && (
                  <div className="text-xs text-acc-gold font-semibold bg-acc-gold/10 border border-acc-gold/20 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5">
                    <AlertCircle size={14} />
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-acc-teal-bright to-acc-blue text-neutral-950 font-display font-black rounded-xl text-sm transition-transform hover:scale-[1.01] active:scale-95 shadow-lg shadow-acc-teal-bright/10"
                  id="submit-login-btn"
                >
                  Confirmar Autenticación
                </button>
              </motion.form>
            </div>
          ) : (
            /* MAIN DASHBOARD SCREEN */
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden bg-brand-bg">
              
              {/* SIDEBAR LEADS METRICS */}
              <div className="w-full md:w-64 bg-brand-card/40 border-r border-brand-border p-5 flex flex-col gap-6 overflow-y-auto">
                <div>
                  <h4 className="text-[10px] font-bold text-neutral-400 tracking-wider uppercase mb-3">Métricas de Leads</h4>
                  <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
                    <div className="bg-brand-bg p-3.5 rounded-xl border border-brand-border flex flex-col">
                      <span className="text-[10px] font-bold text-neutral-400">Total Recibidos</span>
                      <span className="text-2xl font-mono font-black text-white mt-1">{stats.total}</span>
                    </div>
                    <div className="bg-acc-teal-bright/10 p-3.5 rounded-xl border border-acc-teal-bright/25 flex flex-col">
                      <span className="text-[10px] font-bold text-acc-teal-bright">Nuevos</span>
                      <span className="text-2xl font-mono font-black text-acc-teal-bright mt-1">{stats.newer}</span>
                    </div>
                    <div className="bg-brand-bg p-3.5 rounded-xl border border-brand-border flex flex-col">
                      <span className="text-[10px] font-bold text-neutral-400">En Proceso</span>
                      <span className="text-xl font-mono font-semibold text-white mt-1">{stats.contacted}</span>
                    </div>
                    <div className="bg-brand-bg p-3.5 rounded-xl border border-brand-border flex flex-col">
                      <span className="text-[10px] font-bold text-neutral-400">Completados</span>
                      <span className="text-xl font-mono font-semibold text-white mt-1">{stats.closed}</span>
                    </div>
                  </div>
                </div>

                {/* FILTROS POR ESTADO */}
                <div>
                  <h4 className="text-[10px] font-bold text-neutral-400 tracking-wider uppercase mb-2">Filtrar por Estado</h4>
                  <div className="flex flex-row md:flex-col gap-1.5 flex-wrap">
                    {[
                      { key: 'all', label: 'Todos' },
                      { key: 'Nuevo', label: '🆕 Nuevos' },
                      { key: 'Contactado', label: '📞 Contactados' },
                      { key: 'En Espera', label: '⏳ En Espera' },
                      { key: 'Cerrado', label: '✅ Cerrados' },
                    ].map(st => (
                      <button
                        key={st.key}
                        onClick={() => setStatusFilter(st.key)}
                        className={`px-3 py-2 text-left rounded-lg text-xs font-medium transition-all ${
                          statusFilter === st.key
                            ? 'bg-brand-card text-white font-bold border-l-2 border-acc-teal-bright'
                            : 'text-neutral-400 hover:text-white hover:bg-brand-card/50'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-auto hidden md:block">
                  <div className="p-3 bg-brand-bg rounded-xl border border-brand-border text-[10px] leading-relaxed text-neutral-500">
                    <ShieldCheck size={12} className="inline mr-1 text-acc-teal-bright" />
                    Conectado directamente a Firestore Real-time. No requiere migraciones ni purga de registros.
                  </div>
                </div>
              </div>

              {/* CENTRAL MAIN VIEW LEADS */}
              <div className="flex-1 flex flex-col overflow-hidden">
                
                {/* SEARCH AND TABS FILTER */}
                <div className="p-4 border-b border-brand-border bg-brand-card/20 flex flex-col sm:flex-row gap-3 items-center justify-between z-10">
                  
                  {/* Category tabs */}
                  <div className="flex items-center gap-1 bg-brand-bg p-1 rounded-xl self-start w-full sm:w-auto">
                    {[
                      { key: 'all', label: 'Todos' },
                      { key: 'contacto', label: '📧 Contactos' },
                      { key: 'web_brief', label: '🌐 Brief Web' },
                      { key: 'auto_brief', label: '⚙️ Brief Automatización' }
                    ].map(tb => (
                      <button
                        key={tb.key}
                        onClick={() => setActiveTab(tb.key as any)}
                        className={`px-3 py-1.5 rounded-lg text-xs transition-all ${
                          activeTab === tb.key
                            ? 'bg-brand-card-light border border-brand-border text-white font-bold'
                            : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        {tb.label}
                      </button>
                    ))}
                  </div>

                  {/* Search query input */}
                  <div className="relative w-full sm:w-64">
                    <span className="absolute left-3 top-2.5 text-neutral-500">
                      <Search size={14} />
                    </span>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      placeholder="Buscar por nombre, email..."
                      className="w-full bg-brand-bg border border-brand-border hover:border-sh-grey-1 focus:border-acc-teal-bright focus:ring-1 focus:ring-acc-teal-bright rounded-xl py-2 pl-9 pr-4 text-xs text-white outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* SCROLLABLE LEADS TABLE / CARDS GRID */}
                <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
                  {filteredLeads.length === 0 ? (
                    <div className="flex flex-col items-center justify-center min-h-[220px] text-center border border-dashed border-brand-border rounded-2xl bg-brand-card/20">
                      <FileText size={32} className="text-neutral-600 mb-2 animate-pulse" />
                      <p className="text-xs text-neutral-400">No se encontraron leads con los filtros actuales.</p>
                    </div>
                  ) : (
                    filteredLeads.map((lead) => (
                      <motion.div
                        key={lead.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-brand-card/45 border border-brand-border hover:border-sh-grey-1/35 rounded-2xl p-4 md:p-5 shadow-sm transition-all"
                      >
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                          {/* Left: General Info */}
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-sm font-display font-extrabold text-white">
                                {lead.nombre} {lead.apellido || ''}
                              </span>
                              
                              {/* Specific label types */}
                              <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full ${
                                lead.type === 'contacto' ? 'bg-acc-blue/10 border border-acc-blue/20 text-acc-blue' :
                                lead.type === 'web_brief' ? 'bg-acc-teal-bright/10 border border-acc-teal-bright/20 text-acc-teal-bright' :
                                'bg-acc-gold/10 border border-acc-gold/20 text-acc-gold'
                              }`}>
                                {lead.type === 'contacto' ? 'CONTACTO' :
                                 lead.type === 'web_brief' ? 'BRIEF WEB' : 'BRIEF AUTOMATIZACIÓN'}
                              </span>

                              {/* Budget labels */}
                              {lead.presupuesto && (
                                <span className="text-[9px] bg-brand-bg border border-brand-border text-neutral-300 font-mono px-2 py-0.5 rounded-full">
                                  💰 {lead.presupuesto}
                                </span>
                              )}
                              
                              {/* Deadline labels */}
                              {lead.plazo && (
                                <span className="text-[9px] bg-brand-bg border border-brand-border text-neutral-400 font-mono px-2 py-0.5 rounded-full">
                                  ⏱️ {lead.plazo}
                                </span>
                              )}
                            </div>

                            <div className="text-[11px] font-mono text-neutral-400 flex items-center gap-2 flex-wrap pt-0.5">
                              <span className="text-neutral-300 select-all">{lead.email}</span>
                              {lead.telefono && (
                                <>
                                  <span className="text-neutral-600">•</span>
                                  <span className="text-neutral-300 select-all">{lead.telefono}</span>
                                </>
                              )}
                            </div>

                            <div className="text-xs text-neutral-300 bg-brand-bg p-3 rounded-xl border border-brand-border/40 mt-3 whitespace-pre-line leading-relaxed font-sans">
                              {lead.mensaje}
                              
                              {lead.referencias && (
                                <div className="text-[10px] text-neutral-400 font-mono mt-2 border-t border-brand-border/60 pt-1.5 flex items-center gap-1.5">
                                  <span>🔗 Refs:</span>
                                  <span className="text-neutral-300 italic">{lead.referencias}</span>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Right: Actions / Status Controllers */}
                          <div className="flex flex-row md:flex-col items-center md:items-end gap-3 justify-between md:justify-start border-t md:border-t-0 border-brand-border pt-3 md:pt-0 min-w-[200px]">
                            
                            {/* Timestamp */}
                            <div className="text-[10px] font-mono text-neutral-500 flex items-center gap-1">
                              <Calendar size={10} />
                              {formatDate(lead.date)}
                            </div>

                            {/* Status combobox selection selector */}
                            <div className="flex items-center gap-1.5">
                              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest hidden md:inline font-mono font-sans">Estado:</span>
                              <select
                                value={lead.status}
                                onChange={(e) => handleStatusChange(lead.id || '', e.target.value as LeadStatus)}
                                className={`text-xs font-semibold py-1 px-2.5 rounded-lg border outline-none bg-brand-bg cursor-pointer ${
                                  lead.status === 'Nuevo' ? 'border-acc-teal-bright text-acc-teal-bright font-black' :
                                  lead.status === 'Contactado' ? 'border-acc-blue text-acc-blue' :
                                  lead.status === 'En Espera' ? 'border-acc-gold text-acc-gold' :
                                  'border-brand-border text-neutral-500 bg-brand-bg'
                                }`}
                              >
                                <option value="Nuevo">🆕 Nuevo</option>
                                <option value="Contactado">📞 Contactado</option>
                                <option value="En Espera">⏳ En Espera</option>
                                <option value="Cerrado">✅ Cerrado</option>
                              </select>
                            </div>

                            {/* Contact tools array */}
                            <div className="flex items-center gap-1.5 pt-1">
                              {lead.telefono && (
                                <a
                                  href={`https://wa.me/${lead.telefono.replace(/\D/g, '')}?text=Hola%20${encodeURIComponent(lead.nombre)}%2C%20te%20escribimos%20de%20Artiwebsite.%20Recibimos%20tu%20breve%20consulta%20sobre%20${encodeURIComponent(lead.servicio)}...`}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="p-2 text-[#25D366] bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/20 rounded-xl transition-all flex items-center gap-1 text-[10px] font-bold uppercase shadow-inner"
                                  title="Responder por WhatsApp"
                                >
                                  <MessageCircle size={12} /> WhatsApp
                                </a>
                              )}
                              
                              <a
                                href={`mailto:${lead.email}?subject=Artiwebsite%20-%20Contacto%20${encodeURIComponent(lead.servicio)}&body=Hola%20${encodeURIComponent(lead.nombre)}%2C%0D%0A%0D%0A%20Recibí%20tu%20consulta%20acerca%20de...`}
                                className="p-2 text-neutral-400 hover:text-white bg-brand-bg border border-brand-border hover:border-sh-grey-1 rounded-xl transition-colors"
                                title="Responder por Email"
                              >
                                📧
                              </a>

                              <button
                                onClick={() => handleDeleteLead(lead.id || '')}
                                className="p-2 text-neutral-500 hover:text-red-400 bg-brand-bg hover:bg-red-500/5 border border-brand-border hover:border-red-500/15 rounded-xl transition-colors"
                                title="Eliminar consulta"
                                id={`delete-lead-btn-${lead.id}`}
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Note block / Internal log block edit */}
                        <div className="mt-4 pt-3 border-t border-brand-border/60">
                          {editingLeadId === lead.id ? (
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={tempNotes}
                                onChange={e => setTempNotes(e.target.value)}
                                placeholder="Escribe notas de seguimiento..."
                                className="flex-grow bg-brand-bg border border-brand-border rounded-lg py-1 px-3 text-xs text-white outline-none focus:border-acc-teal-bright focus:ring-1 focus:ring-acc-teal-bright"
                                autoFocus
                              />
                              <button
                                onClick={() => saveNotes(lead.id || '')}
                                className="py-1 px-3 bg-acc-teal-bright text-neutral-950 font-bold rounded-lg text-xs"
                              >
                                Guardar
                              </button>
                              <button
                                onClick={() => setEditingLeadId(null)}
                                className="py-1 px-3 bg-brand-card-light text-neutral-400 border border-brand-border rounded-lg text-xs"
                              >
                                Cancelar
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between text-xs font-mono text-neutral-500 gap-4">
                              <span className="truncate max-w-sm">
                                📝 Nota: <span className="text-neutral-400 italic">{lead.notes || 'Sin anotación.'}</span>
                              </span>
                              <button
                                onClick={() => startEditingNotes(lead)}
                                className="text-neutral-400 hover:text-acc-teal-bright transition-colors flex items-center gap-1 font-sans font-semibold text-[11px]"
                                id={`edit-notes-btn-${lead.id}`}
                              >
                                <Edit3 size={10} /> Añadir nota
                              </button>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    ))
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
