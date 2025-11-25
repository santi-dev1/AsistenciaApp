import { Injectable } from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';

@Injectable({
  providedIn: 'root'
})
export class GeolocationService {

  constructor() {}

  // Obtiene la ubicacion actual del dispositivo
  async getCurrentPosition(): Promise<any> {
    try {
      // Verifica los permisos
      const hasPermission = await this.checkPermissions();
      if (!hasPermission) {
        throw new Error('No se otorgaron permisos de ubicación');
      }

      const USAR_UBICACION_MOCK = true;
      if (USAR_UBICACION_MOCK) {
        console.log('Usando ubicación de prueba');
        return {
          latitude: -38.932008,  
          longitude: -68.248817,
          accuracy: 10,
          altitude: null,
          altitudeAccuracy: null,
          heading: null,
          speed: null
        };
      }

      // Obtiene ubicacion real del gps
      const position = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 10000
      });

      console.log('Ubicación obtenida:', position.coords);
      return position.coords;

    } catch (error: any) {
      console.error('Error al obtener ubicación:', error);
      throw new Error('No se pudo obtener la ubicación');
    }
  }

  // Verifica y solicita permisos de ubicacion
  async checkPermissions(): Promise<boolean> {
    try {
      const permissions = await Geolocation.checkPermissions();

      if (permissions.location === 'granted') {
        return true;
      }

      // Solicita los permisos si no estan otorgados
      const requested = await Geolocation.requestPermissions();
      return requested.location === 'granted';

    } catch (error) {
      console.error('Error al verificar permisos:', error);
      return false;
    }
  }

  // Valida si la ubicacion esta dentro del area permitida
  async validarUbicacion(coords: any): Promise<{
    valida: boolean;
    distancia: number;
    mensaje: string;
    ubicacionNombre?: string;
  }> {
    // Coordenadas del instituto ficticias
    const oficinaLat = -38.932008; 
    const oficinaLng = -68.248817;
    const radioPermitido = 300;
    const diffLat = Math.abs(coords.latitude - oficinaLat);
    const diffLng = Math.abs(coords.longitude - oficinaLng);

    
    const distanciaLat = diffLat * 111000;
    const distanciaLng = diffLng * 111000;

    // Calcula distancia total
    const distancia = Math.sqrt((distanciaLat * distanciaLat) + (distanciaLng * distanciaLng));

    console.log('Distancia calculada:', distancia.toFixed(2), 'metros');
    console.log('Tu ubicación:', coords.latitude, coords.longitude);
    console.log('Oficina:', oficinaLat, oficinaLng);

    if (distancia <= radioPermitido) {
      return {
        valida: true,
        distancia: distancia,
        mensaje: 'Ubicación válida en ITS Cipolletti',
        ubicacionNombre: 'ITS Cipolletti'
      };
    } else {
      return {
        valida: false,
        distancia: distancia,
        mensaje: `Estás a ${distancia.toFixed(0)}m de la oficina. Debes estar dentro de ${radioPermitido}m`
      };
    }
  }
}
