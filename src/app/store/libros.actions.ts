import { createActionGroup, props } from '@ngrx/store';
import { Libro } from '../shared/libro';

export const LibrosActions = createActionGroup({
  source: 'Libros',
  events: {
    'Agregar Favorito': props<{ libro: Libro }>(),
    'Leer Ahora': props<{ libro: Libro }>(),
  },
});
