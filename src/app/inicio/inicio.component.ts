import { AsyncPipe } from '@angular/common';
import { Component, inject, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule, RouterExtensions } from '@nativescript/angular';
import { Store } from '@ngrx/store';
import { AjustesService } from '../shared/ajustes.service';
import { lecturaFeature } from '../store/libros.reducers';

@Component({
  selector: 'ns-inicio',
  imports: [NativeScriptCommonModule, AsyncPipe],
  schemas: [NO_ERRORS_SCHEMA],
  template: `
    <ActionBar title="Biblioteca"></ActionBar>
    <GridLayout rows="auto, auto, auto, auto, auto, *" class="pagina">
      <Label row="0" [text]="'Hola, ' + ajustes.nombre()" class="titulo"></Label>
      <Button row="1" text="Buscar libros" class="boton" (tap)="ir('buscar')"></Button>
      <Button row="2" text="Favoritos" class="boton" (tap)="ir('favoritos')"></Button>
      <Button row="3" text="Ajustes" class="boton" (tap)="ir('ajustes')"></Button>
      <Label row="4" text="Leyendo ahora" class="seccion"></Label>
      <ListView row="5" [items]="leyendo$ | async">
        <ng-template let-libro="item">
          <StackLayout class="fila">
            <Label [text]="libro.titulo" class="titulo"></Label>
            <Label [text]="libro.autor" class="subtitulo"></Label>
          </StackLayout>
        </ng-template>
      </ListView>
    </GridLayout>
  `,
})
export class InicioComponent {
  readonly ajustes = inject(AjustesService);
  private router = inject(RouterExtensions);
  // select del Store: la lista se actualiza sola cuando cambia el estado
  readonly leyendo$ = inject(Store).select(lecturaFeature.selectLibros);

  ir(ruta: string): void {
    this.router.navigate(['/' + ruta]);
  }
}
