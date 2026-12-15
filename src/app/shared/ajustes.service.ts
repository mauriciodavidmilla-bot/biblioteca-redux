import { Injectable, signal } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';

const CLAVE = 'nombreUsuario';

@Injectable({ providedIn: 'root' })
export class AjustesService {
  // Se lee del almacenamiento persistente al iniciar la app
  readonly nombre = signal(ApplicationSettings.getString(CLAVE, 'Invitado'));

  guardarNombre(nombre: string): void {
    ApplicationSettings.setString(CLAVE, nombre);
    this.nombre.set(nombre);
  }
}
