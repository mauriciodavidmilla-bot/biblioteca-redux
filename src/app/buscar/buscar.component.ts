import { Component, inject, NO_ERRORS_SCHEMA, signal } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular';
import { Store } from '@ngrx/store';
import { Libro } from '../shared/libro';
import { LibrosApiService } from '../shared/libros-api.service';
import { mostrarToast } from '../shared/toast';
import { LibrosActions } from '../store/libros.actions';

@Component({
  selector: 'ns-buscar',
  imports: [NativeScriptCommonModule, NativeScriptFormsModule],
  schemas: [NO_ERRORS_SCHEMA],
  template: `
    <ActionBar title="Buscar"></ActionBar>
    <GridLayout rows="auto, auto, auto, *" class="pagina">
      <TextField row="0" class="campo" hint="Título o autor" [(ngModel)]="texto"></TextField>
      <Button row="1" text="Buscar" class="boton" (tap)="buscar()"></Button>
      <Label row="2" [text]="estado()" class="subtitulo" textWrap="true"></Label>
      <ListView row="3" [items]="resultados()">
        <ng-template let-libro="item">
          <GridLayout columns="*, auto" class="fila">
            <StackLayout col="0">
              <Label [text]="libro.titulo" class="titulo" textWrap="true"></Label>
              <Label [text]="libro.autor" class="subtitulo"></Label>
            </StackLayout>
            <Label col="1" text="⭐" class="icono" (tap)="guardar(libro)"></Label>
          </GridLayout>
        </ng-template>
      </ListView>
    </GridLayout>
  `,
})
export class BuscarComponent {
  private api = inject(LibrosApiService);
  private store = inject(Store);

  texto = '';
  readonly resultados = signal<Libro[]>([]);
  readonly estado = signal('');

  buscar(): void {
    this.estado.set('Buscando...');
    this.api.buscar(this.texto).subscribe({
      next: (libros) => {
        this.resultados.set(libros);
        this.estado.set(libros.length ? '' : 'Sin resultados');
      },
      error: () => {
        this.resultados.set([]);
        this.estado.set('No se pudo conectar. Revisa la URL de Ngrok en config.ts');
      },
    });
  }

  guardar(libro: Libro): void {
    this.store.dispatch(LibrosActions.agregarFavorito({ libro }));
    mostrarToast(`${libro.titulo} está en favoritos`);
  }
}
