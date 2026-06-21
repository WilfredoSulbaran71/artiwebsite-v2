export type LeadType = 'contacto' | 'web_brief' | 'auto_brief';

export type LeadStatus = 'Nuevo' | 'Contactado' | 'En Espera' | 'Cerrado';

export interface Lead {
  id?: string;
  nombre: string;
  apellido?: string;
  email: string;
  telefono?: string;
  servicio: string;
  mensaje: string;
  date: any; // Firebase Timestamp or ISO date string
  status: LeadStatus;
  notes?: string;
  type: LeadType;
  
  // Brief specific fields (optional, saved only when submitted through the interactive brief steps)
  presupuesto?: string;
  plazo?: string;
  paginasGrid?: string[];
  referencias?: string;
  integraciones?: string[];
  procesosAutomate?: string;
}
