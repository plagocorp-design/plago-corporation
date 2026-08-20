export type DoduPlan = 'basico' | 'estandar' | 'premium';

export type DoduStatus = 'pendiente_cotizacion' | 'cotizado' | 'pagado' | 'en_proceso' | 'listo' | 'completado';

export interface DoduSolicitud {
  id: string;
  nombre: string;
  whatsapp: string;
  correo?: string;
  materia: string;
  universidad?: string;
  fechaEntrega: string;
  plan: DoduPlan;
  archivoUrl?: string;
  archivoNombre?: string;
  comentarios?: string;
  estado: DoduStatus;
  precioCotizado?: number;
  createdAt: string;
  updatedAt: string;
  
  // Entregables
  trabajoUrl?: string;
  explicacionUrl?: string;
  videoUrl?: string;
  sesionAgendada?: string;
}

export interface DoduPlanInfo {
  id: DoduPlan;
  nombre: string;
  descripcion: string;
  incluye: string[];
  precioMinimo: number;
  precioMaximo: number;
  precioMinimoLanzamiento?: number;
  precioMaximoLanzamiento?: number;
}
