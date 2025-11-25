export interface Asistencia {
  id: string;
  userId: string;
  fecha: string; 
  tipo: 'entrada' | 'salida';
  hora: string; 
  timestamp: number;
  ubicacion: Ubicacion;
  foto: string;
  turno?: string; 
}

export interface Ubicacion {
  latitud: number;
  longitud: number;
  precisión?: number;
}

export interface UbicacionValida {
  id: string;
  nombre: string;
  latitud: number;
  longitud: number;
  radio: number;
}

export interface RegistroAsistenciaRequest {
  tipo: 'entrada' | 'salida';
  ubicacion: Ubicacion;
  foto: string;
  turno?: string;
}