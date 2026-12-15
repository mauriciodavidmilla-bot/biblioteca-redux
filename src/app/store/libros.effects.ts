import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { tap } from 'rxjs';
import { mostrarToast } from '../shared/toast';
import { LibrosActions } from './libros.actions';

// Efecto de lado: avisa al usuario sin modificar el store
export const avisarLectura = createEffect(
  (acciones$ = inject(Actions)) =>
    acciones$.pipe(
      ofType(LibrosActions.leerAhora),
      tap(({ libro }) => mostrarToast(`Leyendo ahora: ${libro.titulo}`)),
    ),
  { functional: true, dispatch: false },
);
