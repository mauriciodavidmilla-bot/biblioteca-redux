import { AsyncPipe } from '@angular/common';
import { Component, inject, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { Store } from '@ngrx/store';
import { Libro } from '../shared/libro';
import { LibrosActions } from '../store/libros.actions';
import { favoritosFeature } from '../store/libros.reducers';

@Component({
  selector: 'ns-favoritos',
  imports: [NativeScriptCommonModule, AsyncPipe],
  schemas: [NO_ERRORS_SCHEMA],
  template: `
    <ActionBar title="Favoritos"></ActionBar>
    <ListView [items]="favoritos$ | async">
      <ng-template let-libro="item">
        <GridLayout columns="*, auto" class="fila">
          <StackLayout col="0">
            <Label [text]="libro.titulo" class="titulo" textWrap="true"></Label>
            <Label [text]="libro.autor" class="subtitulo"></Label>
          </StackLayout>
          <Button col="1" text="Leer ahora" class="boton" (tap)="leer(libro)"></Button>
        </GridLayout>
      </ng-template>
    </ListView>
  `,
})
export class FavoritosComponent {
  private store = inject(Store);
  readonly favoritos$ = this.store.select(favoritosFeature.selectLibros);

  leer(libro: Libro): void {
    this.store.dispatch(LibrosActions.leerAhora({ libro }));
  }
}
