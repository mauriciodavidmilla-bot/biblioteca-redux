import { Component, inject, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptFormsModule, RouterExtensions } from '@nativescript/angular';
import { AjustesService } from '../shared/ajustes.service';
import { mostrarToast } from '../shared/toast';

@Component({
  selector: 'ns-ajustes',
  imports: [NativeScriptFormsModule],
  schemas: [NO_ERRORS_SCHEMA],
  template: `
    <ActionBar title="Ajustes"></ActionBar>
    <StackLayout class="pagina">
      <Label [text]="'Usuario actual: ' + ajustes.nombre()" class="titulo"></Label>
      <TextField class="campo" hint="Nombre de usuario" [(ngModel)]="nombre"></TextField>
      <Button text="Guardar" class="boton" (tap)="guardar()"></Button>
    </StackLayout>
  `,
})
export class AjustesComponent {
  readonly ajustes = inject(AjustesService);
  private router = inject(RouterExtensions);
  nombre = this.ajustes.nombre();

  guardar(): void {
    if (!this.nombre.trim()) {
      mostrarToast('Escribe un nombre');
      return;
    }
    this.ajustes.guardarNombre(this.nombre.trim());
    mostrarToast('Nombre guardado');
    this.router.back();
  }
}
